import type {
  SupportMessageType,
  TicketPriority,
  TicketStatus,
} from './support.dto'

export type SupportCategory = {
  id: number
  name: string
  description: string | null
  active: boolean
}

export type SupportAttachment = {
  id: number
  messageId: number | null
  fileName: string
  fileUrl: string
  contentType: string
  uploadedAt: string | null
}

export type SupportMessage = {
  id: number
  ticketId: number | null
  senderId: number
  content: string
  type: SupportMessageType
  createdAt: string | null
  readAt: string | null
  attachments: SupportAttachment[]
}

export type SupportAssignment = {
  id: number
  ticketId: number | null
  adminId: number
  assignedAt: string | null
  endedAt: string | null
}

export type SupportTicket = {
  id: number
  userId: number
  subject: string
  status: TicketStatus
  priority: TicketPriority
  categoryId: number | null
  categoryName: string | null
  createdAt: string | null
  updatedAt: string | null
  resolvedAt: string | null
  messages: SupportMessage[] | null
  assignments: SupportAssignment[] | null
}

export type SupportTicketPage = {
  content: SupportTicket[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export type SupportAttachmentDownload = {
  fileName: string
  objectUrl: string
}
