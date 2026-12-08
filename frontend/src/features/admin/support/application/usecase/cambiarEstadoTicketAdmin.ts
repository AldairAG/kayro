import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SupportTicket } from '../../../../support/domain/support.types'
import type { CambiarEstadoTicketArgs } from '../../domain/soporteAdmin.types'
import { cambiarEstadoTicketAdmin as cambiarEstadoTicketAdminRequest } from '../../infrastructure/soporteAdminApi'

export const cambiarEstadoTicketAdmin = createAsyncThunk<
  SupportTicket,
  CambiarEstadoTicketArgs,
  { rejectValue: string }
>(
  'adminSoporte/cambiarEstadoTicket',
  async ({ ticketId, status }, { rejectWithValue }) => {
    try {
      return await cambiarEstadoTicketAdminRequest(ticketId, { status })
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al actualizar el ticket.',
      )
    }
  },
)
