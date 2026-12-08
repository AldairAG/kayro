export type TicketStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'WAITING_USER'
  | 'RESOLVED'
  | 'CLOSED'

export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
export type SupportMessageType = 'TEXT' | 'SYSTEM'
export type LocalDateTimeDto = string | number[] | null

export type SupportCategoryDto = {
  id: number
  name: string
  description: string | null
  active: boolean
}

export type SupportAttachmentDto = {
  id: number
  messageId: number | null
  fileName: string
  fileUrl: string
  contentType: string
  uploadedAt: LocalDateTimeDto
}

export type SupportMessageDto = {
  id: number
  ticketId: number | null
  senderId: number
  content: string
  type: SupportMessageType
  createdAt: LocalDateTimeDto
  readAt: LocalDateTimeDto
  attachments: SupportAttachmentDto[] | null
}

export type SupportAssignmentDto = {
  id: number
  ticketId: number | null
  adminId: number
  assignedAt: LocalDateTimeDto
  endedAt: LocalDateTimeDto
}

export type SupportTicketDto = {
  id: number
  userId: number
  subject: string
  status: TicketStatus
  priority: TicketPriority
  categoryId: number | null
  categoryName: string | null
  createdAt: LocalDateTimeDto
  updatedAt: LocalDateTimeDto
  resolvedAt: LocalDateTimeDto
  messages: SupportMessageDto[] | null
  assignments: SupportAssignmentDto[] | null
}

export type SupportTicketPageMetadataDto = {
  totalElements?: number
  totalPages?: number
  size?: number
  number?: number
}

export type SupportTicketPageDto = {
  content?: SupportTicketDto[]
  page?: SupportTicketPageMetadataDto
} & SupportTicketPageMetadataDto

export type CrearTicketRequestDto = {
  subject: string
  categoryId: number
  description: string
  priority: TicketPriority
}

export type AgregarMensajeRequestDto = {
  content: string
}

export type CambiarEstadoTicketRequestDto = {
  status: TicketStatus
}
