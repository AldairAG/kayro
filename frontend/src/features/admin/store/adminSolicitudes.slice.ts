import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../identidad/auth/store/auth.slice'
import { obtenerSolicitudesCompraPaquete } from '../application/query/obtenerSolicitudesCompraPaquete'
import { aprobarSolicitudCompraPaquete } from '../application/usecase/aprobarSolicitudCompraPaquete'
import { rechazarSolicitudCompraPaquete } from '../application/usecase/rechazarSolicitudCompraPaquete'
import type { SolicitudCompraAdmin } from '../domain/solicitudCompraPaquete.types'

type AccionSolicitud = { id: number; tipo: 'aprobar' | 'rechazar' }

type AdminSolicitudesState = {
  data: SolicitudCompraAdmin[]
  totalElements: number
  totalPages: number
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  accion: AccionSolicitud | null
  accionError: string | null
}

const initialState: AdminSolicitudesState = {
  data: [],
  totalElements: 0,
  totalPages: 1,
  status: 'idle',
  error: null,
  accion: null,
  accionError: null,
}

function reemplazarSolicitud(state: AdminSolicitudesState, solicitud: SolicitudCompraAdmin) {
  state.data = state.data.map((item) => (item.id === solicitud.id ? solicitud : item))
}

const adminSolicitudesSlice = createSlice({
  name: 'adminSolicitudes',
  initialState,
  reducers: {
    clearAccionError(state) {
      state.accionError = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(obtenerSolicitudesCompraPaquete.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(obtenerSolicitudesCompraPaquete.fulfilled, (state, action) => {
        state.data = action.payload.content
        state.totalElements = action.payload.totalElements
        state.totalPages = Math.max(1, action.payload.totalPages)
        state.status = 'succeeded'
        state.error = null
      })
      .addCase(obtenerSolicitudesCompraPaquete.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'No se pudieron cargar las solicitudes.'
      })
      .addCase(aprobarSolicitudCompraPaquete.pending, (state, action) => {
        state.accion = { id: action.meta.arg, tipo: 'aprobar' }
        state.accionError = null
      })
      .addCase(aprobarSolicitudCompraPaquete.fulfilled, (state, action) => {
        reemplazarSolicitud(state, action.payload)
        state.accion = null
      })
      .addCase(aprobarSolicitudCompraPaquete.rejected, (state, action) => {
        state.accion = null
        state.accionError = action.payload ?? action.error.message ?? 'No se pudo aprobar la solicitud.'
      })
      .addCase(rechazarSolicitudCompraPaquete.pending, (state, action) => {
        state.accion = { id: action.meta.arg, tipo: 'rechazar' }
        state.accionError = null
      })
      .addCase(rechazarSolicitudCompraPaquete.fulfilled, (state, action) => {
        reemplazarSolicitud(state, action.payload)
        state.accion = null
      })
      .addCase(rechazarSolicitudCompraPaquete.rejected, (state, action) => {
        state.accion = null
        state.accionError = action.payload ?? action.error.message ?? 'No se pudo rechazar la solicitud.'
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearAccionError } = adminSolicitudesSlice.actions
export default adminSolicitudesSlice.reducer
