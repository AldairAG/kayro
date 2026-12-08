import { createAsyncThunk } from '@reduxjs/toolkit'
import type { CrearTicketRequestDto } from '../../domain/support.dto'
import type { SupportTicket } from '../../domain/support.types'
import { crearTicket as crearTicketRequest } from '../../infrastructure/supportApi'

export const crearTicket = createAsyncThunk<
  SupportTicket,
  CrearTicketRequestDto,
  { rejectValue: string }
>('soporte/crearTicket', async (request, { rejectWithValue }) => {
  try {
    return await crearTicketRequest(request)
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al crear el ticket.',
    )
  }
})
