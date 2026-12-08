import { apiBase } from '../../../../app/api/apiBase'
import type {
  CambiarEstadoTicketRequestDto,
  SupportTicketDto,
  SupportTicketPageDto,
} from '../../../support/domain/support.dto'
import type { SupportTicket, SupportTicketPage } from '../../../support/domain/support.types'
import {
  mapSupportTicketDto,
  mapSupportTicketPageDto,
} from '../../../support/infrastructure/support.mapper'
import type { AdminTicketPageQuery } from '../domain/soporteAdmin.types'

const TICKETS_PATH = '/support/tickets'

export async function obtenerTicketsAdmin(
  query: AdminTicketPageQuery,
): Promise<SupportTicketPage> {
  const params = new URLSearchParams({
    pagina: String(query.pagina),
    tamanio: String(query.tamanio),
  })
  if (query.status) params.set('status', query.status)

  const response = await apiBase.get<SupportTicketPageDto>(
    `${TICKETS_PATH}?${params.toString()}`,
  )

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudieron cargar los tickets de soporte.')
  }

  return mapSupportTicketPageDto(response.data)
}

export async function cambiarEstadoTicketAdmin(
  ticketId: number,
  request: CambiarEstadoTicketRequestDto,
): Promise<SupportTicket> {
  const response = await apiBase.patch<SupportTicketDto>(
    `${TICKETS_PATH}/${ticketId}/status`,
    request,
  )

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo actualizar el estado del ticket.')
  }

  return mapSupportTicketDto(response.data)
}
