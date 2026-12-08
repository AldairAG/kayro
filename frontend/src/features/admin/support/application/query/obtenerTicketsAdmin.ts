import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { SupportTicketPage } from '../../../../support/domain/support.types'
import type { AdminTicketPageQuery } from '../../domain/soporteAdmin.types'
import { obtenerTicketsAdmin as obtenerTicketsAdminRequest } from '../../infrastructure/soporteAdminApi'

function sameQuery(left: AdminTicketPageQuery, right: AdminTicketPageQuery): boolean {
  return left.status === right.status &&
    left.pagina === right.pagina &&
    left.tamanio === right.tamanio
}

export const obtenerTicketsAdmin = createAsyncThunk<
  SupportTicketPage,
  AdminTicketPageQuery,
  { rejectValue: string; state: RootState }
>(
  'adminSoporte/obtenerTickets',
  async (query, { rejectWithValue }) => {
    try {
      return await obtenerTicketsAdminRequest(query)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al cargar los tickets.',
      )
    }
  },
  {
    condition: (query, { getState }) => {
      const state = getState().adminSoporte
      return state.status !== 'loading' || !sameQuery(state.query, query)
    },
  },
)
