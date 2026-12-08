import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../store'
import type { SupportTicket } from '../../domain/support.types'
import { obtenerDetalleTicket as obtenerDetalleTicketRequest } from '../../infrastructure/supportApi'

export const obtenerDetalleTicket = createAsyncThunk<
  SupportTicket,
  number,
  { rejectValue: string; state: RootState }
>('soporte/obtenerDetalleTicket', async (ticketId, { rejectWithValue }) => {
  try {
    return await obtenerDetalleTicketRequest(ticketId)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al cargar el ticket.',
    )
  }
}, {
  condition: (ticketId, { getState }) => {
    const state = getState().soporte
    return state.detailStatus !== 'loading' || state.selectedTicketId !== ticketId
  },
})
