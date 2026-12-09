import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../store'
import type { HistorialQueryDto } from '../../domain/historial.dto'
import type { HistorialPage } from '../../domain/historial.types'
import { obtenerHistorialTransacciones as obtenerHistorialRequest } from '../../infrastructure/historialApi'

export const obtenerHistorialTransacciones = createAsyncThunk<
  HistorialPage,
  HistorialQueryDto,
  { rejectValue: string; state: RootState }
>('historial/obtenerTransacciones', async (query, { rejectWithValue }) => {
  try {
    return await obtenerHistorialRequest(query)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al cargar el historial.',
    )
  }
}, {
  condition: (query, { getState }) => {
    const rootState = getState()
    if (!rootState.auth.token) return false

    const state = rootState.historial
    const sameQuery =
      state.query.pagina === query.pagina &&
      state.query.tamanio === query.tamanio &&
      state.query.fechaInicio === query.fechaInicio &&
      state.query.fechaFin === query.fechaFin &&
      state.query.concepto === query.concepto

    return state.status !== 'loading' || !sameQuery
  },
})
