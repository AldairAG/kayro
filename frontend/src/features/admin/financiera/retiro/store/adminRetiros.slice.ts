import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../../../identidad/auth/store/auth.slice'
import { aprobarSolicitudRetiroAdmin } from '../application/usecase/aprobarSolicitudRetiroAdmin'
import { rechazarSolicitudRetiroAdmin } from '../application/usecase/rechazarSolicitudRetiroAdmin'
import { obtenerSolicitudesRetiroAdmin } from '../application/query/obtenerSolicitudesRetiroAdmin'
import type { ObtenerSolicitudesRetiroArgs } from '../domain/retiroAdmin.dto'
import type { SolicitudRetiroAdmin, SolicitudesRetiroPage } from '../domain/retiroAdmin.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'
type AdminRetiroAction = { id: number; accion: 'aprobar' | 'rechazar' }

type AdminRetirosState = {
  data: SolicitudesRetiroPage | null
  status: RequestStatus
  error: string | null
  query: ObtenerSolicitudesRetiroArgs
  queryRequestId: string | null
  accion: AdminRetiroAction | null
  accionError: string | null
  successMessage: string | null
}

const initialState: AdminRetirosState = {
  data: null,
  status: 'idle',
  error: null,
  query: { pagina: 0, tamanio: 10 },
  queryRequestId: null,
  accion: null,
  accionError: null,
  successMessage: null,
}

function reemplazarSolicitud(state: AdminRetirosState, solicitud: SolicitudRetiroAdmin) {
  if (!state.data) return
  state.data.content = state.data.content.map((item) =>
    item.id === solicitud.id ? solicitud : item,
  )
}

const adminRetirosSlice = createSlice({
  name: 'adminRetiros',
  initialState,
  reducers: {
    clearAdminRetiroFeedback(state) {
      state.accionError = null
      state.successMessage = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(obtenerSolicitudesRetiroAdmin.pending, (state, action) => {
        state.status = 'loading'
        state.error = null
        state.query = action.meta.arg
        state.queryRequestId = action.meta.requestId
      })
      .addCase(obtenerSolicitudesRetiroAdmin.fulfilled, (state, action) => {
        if (state.queryRequestId !== action.meta.requestId) return
        state.data = action.payload
        state.status = 'succeeded'
        state.error = null
        state.queryRequestId = null
      })
      .addCase(obtenerSolicitudesRetiroAdmin.rejected, (state, action) => {
        if (state.queryRequestId !== action.meta.requestId) return
        state.status = 'failed'
        state.error =
          action.payload ?? action.error.message ?? 'No se pudieron cargar las solicitudes de retiro.'
        state.queryRequestId = null
      })
      .addCase(aprobarSolicitudRetiroAdmin.pending, (state, action) => {
        state.accion = { id: action.meta.arg, accion: 'aprobar' }
        state.accionError = null
        state.successMessage = null
      })
      .addCase(aprobarSolicitudRetiroAdmin.fulfilled, (state, action) => {
        reemplazarSolicitud(state, action.payload)
        state.accion = null
        state.successMessage = `La solicitud #${action.payload.id} fue aprobada.`
      })
      .addCase(aprobarSolicitudRetiroAdmin.rejected, (state, action) => {
        state.accion = null
        state.accionError =
          action.payload ?? action.error.message ?? 'No se pudo aprobar la solicitud.'
      })
      .addCase(rechazarSolicitudRetiroAdmin.pending, (state, action) => {
        state.accion = { id: action.meta.arg, accion: 'rechazar' }
        state.accionError = null
        state.successMessage = null
      })
      .addCase(rechazarSolicitudRetiroAdmin.fulfilled, (state, action) => {
        reemplazarSolicitud(state, action.payload)
        state.accion = null
        state.successMessage = `La solicitud #${action.payload.id} fue rechazada y el saldo fue devuelto.`
      })
      .addCase(rechazarSolicitudRetiroAdmin.rejected, (state, action) => {
        state.accion = null
        state.accionError =
          action.payload ?? action.error.message ?? 'No se pudo rechazar la solicitud.'
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearAdminRetiroFeedback } = adminRetirosSlice.actions
export default adminRetirosSlice.reducer
