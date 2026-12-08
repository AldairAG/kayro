import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../../identidad/auth/store/auth.slice'
import { crearSolicitudRetiro } from '../application/usecase/crearSolicitudRetiro'
import { obtenerMisSolicitudesRetiro } from '../application/query/obtenerMisSolicitudesRetiro'
import type { SolicitudRetiro } from '../domain/solicitudRetiro.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type RetiroState = {
  mias: SolicitudRetiro[]
  miasStatus: RequestStatus
  miasError: string | null
  ultimaSolicitud: SolicitudRetiro | null
  status: RequestStatus
  error: string | null
}

const initialState: RetiroState = {
  mias: [],
  miasStatus: 'idle',
  miasError: null,
  ultimaSolicitud: null,
  status: 'idle',
  error: null,
}

const retiroSlice = createSlice({
  name: 'retiro',
  initialState,
  reducers: {
    clearRetiroFeedback(state) {
      state.status = 'idle'
      state.error = null
      state.ultimaSolicitud = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(crearSolicitudRetiro.pending, (state) => {
        state.status = 'loading'
        state.error = null
        state.ultimaSolicitud = null
      })
      .addCase(crearSolicitudRetiro.fulfilled, (state, action) => {
        state.ultimaSolicitud = action.payload
        state.mias = [
          action.payload,
          ...state.mias.filter((solicitud) => solicitud.id !== action.payload.id),
        ]
        state.status = 'succeeded'
        state.error = null
        state.miasStatus = 'succeeded'
        state.miasError = null
      })
      .addCase(crearSolicitudRetiro.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'No se pudo crear la solicitud.'
      })
      .addCase(obtenerMisSolicitudesRetiro.pending, (state) => {
        state.miasStatus = 'loading'
        state.miasError = null
      })
      .addCase(obtenerMisSolicitudesRetiro.fulfilled, (state, action) => {
        state.mias = action.payload
        state.miasStatus = 'succeeded'
        state.miasError = null
      })
      .addCase(obtenerMisSolicitudesRetiro.rejected, (state, action) => {
        state.miasStatus = 'failed'
        state.miasError =
          action.payload ?? action.error.message ?? 'No se pudieron cargar tus retiros.'
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearRetiroFeedback } = retiroSlice.actions
export default retiroSlice.reducer
