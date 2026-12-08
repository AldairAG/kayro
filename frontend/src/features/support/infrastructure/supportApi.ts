import { apiBase } from '../../../app/api/apiBase'
import type {
  AgregarMensajeRequestDto,
  CrearTicketRequestDto,
  SupportAttachmentDto,
  SupportCategoryDto,
  SupportMessageDto,
  SupportTicketDto,
} from '../domain/support.dto'
import type {
  SupportAttachment,
  SupportCategory,
  SupportMessage,
  SupportTicket,
} from '../domain/support.types'
import {
  mapSupportAttachmentDto,
  mapSupportCategoryDto,
  mapSupportMessageDto,
  mapSupportTicketDto,
} from './support.mapper'

const CATEGORIES_PATH = '/support/categories'
const TICKETS_PATH = '/support/tickets'

export async function obtenerCategoriasSoporte(): Promise<SupportCategory[]> {
  const response = await apiBase.get<SupportCategoryDto[]>(CATEGORIES_PATH)

  if (!response.success || !Array.isArray(response.data)) {
    throw new Error(response.message || 'No se pudieron cargar las categorías de soporte.')
  }

  return response.data.map(mapSupportCategoryDto)
}

export async function obtenerMisTickets(): Promise<SupportTicket[]> {
  const response = await apiBase.get<SupportTicketDto[]>(`${TICKETS_PATH}/mios`)

  if (!response.success || !Array.isArray(response.data)) {
    throw new Error(response.message || 'No se pudieron cargar tus tickets.')
  }

  return response.data.map(mapSupportTicketDto)
}

export async function obtenerDetalleTicket(ticketId: number): Promise<SupportTicket> {
  const response = await apiBase.get<SupportTicketDto>(`${TICKETS_PATH}/${ticketId}`)

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo cargar el detalle del ticket.')
  }

  return mapSupportTicketDto(response.data)
}

export async function crearTicket(request: CrearTicketRequestDto): Promise<SupportTicket> {
  const response = await apiBase.post<SupportTicketDto>(TICKETS_PATH, request)

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo crear el ticket.')
  }

  return mapSupportTicketDto(response.data)
}

export async function agregarMensaje(
  ticketId: number,
  request: AgregarMensajeRequestDto,
): Promise<SupportMessage> {
  const response = await apiBase.post<SupportMessageDto>(
    `${TICKETS_PATH}/${ticketId}/messages`,
    request,
  )

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo enviar el mensaje.')
  }

  return mapSupportMessageDto(response.data)
}

export async function adjuntarArchivo(
  messageId: number,
  file: File,
): Promise<SupportAttachment> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await apiBase.uploadFile<SupportAttachmentDto>(
    `/support/messages/${messageId}/attachments`,
    formData,
  )

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo adjuntar el archivo.')
  }

  return mapSupportAttachmentDto(response.data)
}

export async function descargarArchivoSoporte(fileUrl: string): Promise<Blob> {
  return apiBase.descargarArchivo(fileUrl)
}
