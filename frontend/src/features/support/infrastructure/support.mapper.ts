import type {
  LocalDateTimeDto,
  SupportAttachmentDto,
  SupportCategoryDto,
  SupportMessageDto,
  SupportTicketPageDto,
  SupportTicketDto,
} from '../domain/support.dto'
import type {
  SupportAttachment,
  SupportCategory,
  SupportMessage,
  SupportTicketPage,
  SupportTicket,
} from '../domain/support.types'

function mapDate(value: LocalDateTimeDto): string | null {
  if (!value) return null
  if (typeof value === 'string') return value

  const [year, month = 1, day = 1, hour = 0, minute = 0, second = 0, nanosecond = 0] = value
  const date = new Date(
    year,
    month - 1,
    day,
    hour,
    minute,
    second,
    Math.floor(nanosecond / 1_000_000),
  )

  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export function mapSupportCategoryDto(dto: SupportCategoryDto): SupportCategory {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    active: dto.active,
  }
}

export function mapSupportAttachmentDto(dto: SupportAttachmentDto): SupportAttachment {
  return {
    ...dto,
    uploadedAt: mapDate(dto.uploadedAt),
  }
}

export function mapSupportMessageDto(dto: SupportMessageDto): SupportMessage {
  return {
    ...dto,
    createdAt: mapDate(dto.createdAt),
    readAt: mapDate(dto.readAt),
    attachments: (dto.attachments ?? []).map(mapSupportAttachmentDto),
  }
}

export function mapSupportTicketDto(dto: SupportTicketDto): SupportTicket {
  return {
    ...dto,
    createdAt: mapDate(dto.createdAt),
    updatedAt: mapDate(dto.updatedAt),
    resolvedAt: mapDate(dto.resolvedAt),
    messages: dto.messages?.map(mapSupportMessageDto) ?? null,
    assignments:
      dto.assignments?.map((assignment) => ({
        ...assignment,
        assignedAt: mapDate(assignment.assignedAt),
        endedAt: mapDate(assignment.endedAt),
      })) ?? null,
  }
}

export function mapSupportTicketPageDto(dto: SupportTicketPageDto): SupportTicketPage {
  const content = (dto.content ?? []).map(mapSupportTicketDto)
  const metadata = dto.page ?? dto
  const { totalElements, totalPages, size, number } = metadata

  if (
    totalElements === undefined ||
    totalPages === undefined ||
    size === undefined ||
    number === undefined
  ) {
    throw new Error('El servidor devolvió metadatos de paginación incompletos.')
  }

  return { content, totalElements, totalPages, size, number }
}
