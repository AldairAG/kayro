import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../../identidad/auth/store/auth.slice'
import { obtenerMisSolicitudes } from '../application/query/obtenerMisSolicitudes'
import { crearSolicitudCompraPaquete } from '../application/usecase/crearSolicitudCompraPaquete'
import type { SolicitudCompraPaquete } from '../domain/solicitudCompraPaquete.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type PaquetesState = {
  mias: SolicitudCompraPaquete[]
  miasStatus: RequestStatus
  miasError: string | null
  ultimaSolicitud: SolicitudCompraPaquete | null
  status: RequestStatus
  error: string | null
}

const initialState: PaquetesState = {
  mias: [],
  miasStatus: 'idle',
  miasError: null,
  ultimaSolicitud: null,
  status: 'idle',
  error: null,
}

const paquetesSlice = createSlice({
  name: 'paquetes',
  initialState,
  reducers: {
    clearSolicitudFeedback(state) {
      state.status = 'idle'
      state.error = null
      state.ultimaSolicitud = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(crearSolicitudCompraPaquete.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(crearSolicitudCompraPaquete.fulfilled, (state, action) => {
        state.ultimaSolicitud = action.payload
        state.mias = [action.payload, ...state.mias.filter((s) => s.id !== action.payload.id)]
        state.status = 'succeeded'
        state.error = null
      })
      .addCase(crearSolicitudCompraPaquete.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'No se pudo crear la solicitud.'
      })
      .addCase(obtenerMisSolicitudes.pending, (state) => {
        state.miasStatus = 'loading'
        state.miasError = null
      })
      .addCase(obtenerMisSolicitudes.fulfilled, (state, action) => {
        state.mias = action.payload
        state.miasStatus = 'succeeded'
        state.miasError = null
      })
      .addCase(obtenerMisSolicitudes.rejected, (state, action) => {
        state.miasStatus = 'failed'
        state.miasError = action.payload ?? action.error.message ?? 'No se pudieron cargar tus solicitudes.'
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearSolicitudFeedback } = paquetesSlice.actions
export default paquetesSlice.reducer
