import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../store'
import type { SupportTicket } from '../../domain/support.types'
import { obtenerMisTickets as obtenerMisTicketsRequest } from '../../infrastructure/supportApi'

export const obtenerMisTickets = createAsyncThunk<
  SupportTicket[],
  void,
  { rejectValue: string; state: RootState }
>('soporte/obtenerMisTickets', async (_, { rejectWithValue }) => {
  try {
    return await obtenerMisTicketsRequest()
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al cargar tus tickets.',
    )
  }
}, {
  condition: (_, { getState }) => getState().soporte.ticketsStatus !== 'loading',
})
