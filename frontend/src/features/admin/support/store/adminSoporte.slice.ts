import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../../identidad/auth/store/auth.slice'
import { cambiarEstadoTicketAdmin } from '../application/usecase/cambiarEstadoTicketAdmin'
import { obtenerTicketsAdmin } from '../application/query/obtenerTicketsAdmin'
import type { AdminTicketPageQuery, CambiarEstadoTicketArgs } from '../domain/soporteAdmin.types'
import type { SupportTicketPage } from '../../../support/domain/support.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type AdminSoporteState = {
  data: SupportTicketPage | null
  query: AdminTicketPageQuery
  status: RequestStatus
  error: string | null
  requestId: string | null
  accion: CambiarEstadoTicketArgs | null
  accionError: string | null
}

const initialState: AdminSoporteState = {
  data: null,
  query: { status: null, pagina: 0, tamanio: 10 },
  status: 'idle',
  error: null,
  requestId: null,
  accion: null,
  accionError: null,
}

const adminSoporteSlice = createSlice({
  name: 'adminSoporte',
  initialState,
  reducers: {
    clearAdminSupportActionError(state) {
      state.accionError = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(obtenerTicketsAdmin.pending, (state, action) => {
        state.query = action.meta.arg
        state.status = 'loading'
        state.error = null
        state.requestId = action.meta.requestId
      })
      .addCase(obtenerTicketsAdmin.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.data = action.payload
        state.query = action.meta.arg
        state.status = 'succeeded'
        state.error = null
        state.requestId = null
      })
      .addCase(obtenerTicketsAdmin.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.status = 'failed'
        state.error =
          action.payload ?? action.error.message ?? 'No se pudieron cargar los tickets.'
        state.requestId = null
      })
      .addCase(cambiarEstadoTicketAdmin.pending, (state, action) => {
        state.accion = action.meta.arg
        state.accionError = null
      })
      .addCase(cambiarEstadoTicketAdmin.fulfilled, (state, action) => {
        if (state.data) {
          state.data.content = state.data.content.map((ticket) =>
            ticket.id === action.payload.id ? action.payload : ticket,
          )
        }
        state.accion = null
        state.accionError = null
      })
      .addCase(cambiarEstadoTicketAdmin.rejected, (state, action) => {
        state.accion = null
        state.accionError =
          action.payload ?? action.error.message ?? 'No se pudo actualizar el ticket.'
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearAdminSupportActionError } = adminSoporteSlice.actions
export default adminSoporteSlice.reducer
