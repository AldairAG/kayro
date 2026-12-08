import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { logout } from '../../identidad/auth/store/auth.slice'
import { obtenerCategoriasSoporte } from '../application/query/obtenerCategoriasSoporte'
import { obtenerDetalleTicket } from '../application/query/obtenerDetalleTicket'
import { obtenerMisTickets } from '../application/query/obtenerMisTickets'
import { agregarMensaje } from '../application/usecase/agregarMensaje'
import { adjuntarArchivo, descargarAdjunto } from '../application/usecase/adjuntarArchivo'
import { crearTicket } from '../application/usecase/crearTicket'
import type { SupportCategory, SupportTicket } from '../domain/support.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type SupportState = {
  categories: SupportCategory[]
  categoriesStatus: RequestStatus
  categoriesError: string | null
  tickets: SupportTicket[]
  ticketsStatus: RequestStatus
  ticketsError: string | null
  selectedTicketId: number | null
  activeTicket: SupportTicket | null
  detailStatus: RequestStatus
  detailError: string | null
  detailRequestId: string | null
  createStatus: RequestStatus
  createError: string | null
  messageStatus: RequestStatus
  messageError: string | null
  attachmentStatus: RequestStatus
  attachmentError: string | null
  downloadError: string | null
}

const initialState: SupportState = {
  categories: [],
  categoriesStatus: 'idle',
  categoriesError: null,
  tickets: [],
  ticketsStatus: 'idle',
  ticketsError: null,
  selectedTicketId: null,
  activeTicket: null,
  detailStatus: 'idle',
  detailError: null,
  detailRequestId: null,
  createStatus: 'idle',
  createError: null,
  messageStatus: 'idle',
  messageError: null,
  attachmentStatus: 'idle',
  attachmentError: null,
  downloadError: null,
}

const supportSlice = createSlice({
  name: 'soporte',
  initialState,
  reducers: {
    selectSupportTicket(state, action: PayloadAction<number | null>) {
      state.selectedTicketId = action.payload
      state.activeTicket = null
      state.detailStatus = 'idle'
      state.detailError = null
      state.detailRequestId = null
      state.messageStatus = 'idle'
      state.messageError = null
      state.attachmentStatus = 'idle'
      state.attachmentError = null
      state.downloadError = null
    },
    clearSupportFeedback(state) {
      state.createStatus = 'idle'
      state.createError = null
      state.messageStatus = 'idle'
      state.messageError = null
      state.attachmentStatus = 'idle'
      state.attachmentError = null
      state.downloadError = null
    },
    clearSupportDownloadError(state) {
      state.downloadError = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(obtenerCategoriasSoporte.pending, (state) => {
        state.categoriesStatus = 'loading'
        state.categoriesError = null
      })
      .addCase(obtenerCategoriasSoporte.fulfilled, (state, action) => {
        state.categories = action.payload
        state.categoriesStatus = 'succeeded'
        state.categoriesError = null
      })
      .addCase(obtenerCategoriasSoporte.rejected, (state, action) => {
        state.categoriesStatus = 'failed'
        state.categoriesError =
          action.payload ?? action.error.message ?? 'No se pudieron cargar las categorías.'
      })
      .addCase(obtenerMisTickets.pending, (state) => {
        state.ticketsStatus = 'loading'
        state.ticketsError = null
      })
      .addCase(obtenerMisTickets.fulfilled, (state, action) => {
        state.tickets = action.payload
        state.ticketsStatus = 'succeeded'
        state.ticketsError = null
      })
      .addCase(obtenerMisTickets.rejected, (state, action) => {
        state.ticketsStatus = 'failed'
        state.ticketsError =
          action.payload ?? action.error.message ?? 'No se pudieron cargar tus tickets.'
      })
      .addCase(obtenerDetalleTicket.pending, (state, action) => {
        state.selectedTicketId = action.meta.arg
        state.detailStatus = 'loading'
        state.detailError = null
        state.detailRequestId = action.meta.requestId
      })
      .addCase(obtenerDetalleTicket.fulfilled, (state, action) => {
        if (
          state.detailRequestId !== action.meta.requestId ||
          state.selectedTicketId !== action.payload.id
        ) return
        state.activeTicket = action.payload
        state.detailStatus = 'succeeded'
        state.detailRequestId = null
        state.detailError = null
      })
      .addCase(obtenerDetalleTicket.rejected, (state, action) => {
        if (state.detailRequestId !== action.meta.requestId) return
        state.detailStatus = 'failed'
        state.detailError =
          action.payload ?? action.error.message ?? 'No se pudo cargar el ticket.'
      })
      .addCase(crearTicket.pending, (state) => {
        state.createStatus = 'loading'
        state.createError = null
      })
      .addCase(crearTicket.fulfilled, (state, action) => {
        state.tickets = [
          action.payload,
          ...state.tickets.filter((ticket) => ticket.id !== action.payload.id),
        ]
        state.selectedTicketId = action.payload.id
        state.activeTicket = action.payload
        state.detailStatus = 'succeeded'
        state.detailRequestId = null
        state.createStatus = 'succeeded'
        state.createError = null
      })
      .addCase(crearTicket.rejected, (state, action) => {
        state.createStatus = 'failed'
        state.createError =
          action.payload ?? action.error.message ?? 'No se pudo crear el ticket.'
      })
      .addCase(agregarMensaje.pending, (state) => {
        state.messageStatus = 'loading'
        state.messageError = null
      })
      .addCase(agregarMensaje.fulfilled, (state, action) => {
        state.messageStatus = 'succeeded'
        state.messageError = null
        if (
          state.activeTicket?.id === action.meta.arg.ticketId &&
          state.activeTicket.messages
        ) {
          state.activeTicket.messages.push(action.payload)
        }
      })
      .addCase(agregarMensaje.rejected, (state, action) => {
        state.messageStatus = 'failed'
        state.messageError =
          action.payload ?? action.error.message ?? 'No se pudo enviar el mensaje.'
      })
      .addCase(adjuntarArchivo.pending, (state) => {
        state.attachmentStatus = 'loading'
        state.attachmentError = null
      })
      .addCase(adjuntarArchivo.fulfilled, (state, action) => {
        state.attachmentStatus = 'succeeded'
        state.attachmentError = null
        const messages = state.activeTicket?.messages
        const message = messages?.find((item) => item.id === action.payload.messageId)
        if (message) message.attachments.push(action.payload)
      })
      .addCase(adjuntarArchivo.rejected, (state, action) => {
        state.attachmentStatus = 'failed'
        state.attachmentError =
          action.payload ?? action.error.message ?? 'No se pudo adjuntar el archivo.'
      })
      .addCase(descargarAdjunto.rejected, (state, action) => {
        state.downloadError =
          action.payload ?? action.error.message ?? 'No se pudo descargar el archivo.'
      })
      .addCase(logout, () => initialState)
  },
})

export const {
  clearSupportDownloadError,
  clearSupportFeedback,
  selectSupportTicket,
} = supportSlice.actions
export default supportSlice.reducer
