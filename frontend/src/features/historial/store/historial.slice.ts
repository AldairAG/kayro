import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../identidad/auth/store/auth.slice'
import { obtenerHistorialTransacciones } from '../application/query/obtenerHistorialTransacciones'
import type { HistorialQueryDto } from '../domain/historial.dto'
import type { HistorialPage } from '../domain/historial.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type HistorialState = {
  data: HistorialPage
  query: HistorialQueryDto
  status: RequestStatus
  error: string | null
  requestId: string | null
}

const initialState: HistorialState = {
  data: {
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: 10,
    number: 0,
  },
  query: { pagina: 0, tamanio: 10 },
  status: 'idle',
  error: null,
  requestId: null,
}

const historialSlice = createSlice({
  name: 'historial',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(obtenerHistorialTransacciones.pending, (state, action) => {
        state.query = action.meta.arg
        state.requestId = action.meta.requestId
        state.status = 'loading'
        state.error = null
      })
      .addCase(obtenerHistorialTransacciones.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.data = action.payload
        state.requestId = null
        state.status = 'succeeded'
        state.error = null
      })
      .addCase(obtenerHistorialTransacciones.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.requestId = null
        state.status = 'failed'
        state.error =
          action.payload ?? action.error.message ?? 'No se pudo cargar el historial.'
      })
      .addCase(logout, () => initialState)
  },
})

export default historialSlice.reducer
