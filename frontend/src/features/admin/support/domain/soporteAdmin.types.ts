import type { TicketStatus } from '../../../support/domain/support.dto'

export type AdminTicketPageQuery = {
  status: TicketStatus | null
  pagina: number
  tamanio: number
}

export type CambiarEstadoTicketArgs = {
  ticketId: number
  status: TicketStatus
}
