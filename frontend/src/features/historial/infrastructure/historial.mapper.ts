import type {
  HistorialPageDto,
  LocalDateTimeDto,
  TransaccionHistorialDto,
} from '../domain/historial.dto'
import type { HistorialPage, TransaccionHistorial } from '../domain/historial.types'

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

function mapAmount(value: number | string | null): number | null {
  if (value === null) return null
  const amount = Number(value)
  if (!Number.isFinite(amount)) {
    throw new Error('El servidor devolvió un importe de transacción inválido.')
  }
  return amount
}

export function mapTransaccionHistorialDto(
  dto: TransaccionHistorialDto,
): TransaccionHistorial {
  return {
    id: dto.id,
    concepto: dto.concepto,
    tipo: dto.tipo,
    monto: mapAmount(dto.monto),
    saldoAnterior: mapAmount(dto.saldoAnterior),
    saldoPosterior: mapAmount(dto.saldoPosterior),
    descripcion: dto.descripcion,
    createdAt: mapDate(dto.createdAt),
    walletId: dto.walletId,
    walletNombre: dto.walletNombre,
    walletTipo: dto.walletTipo,
  }
}

export function mapHistorialPageDto(dto: HistorialPageDto): HistorialPage {
  const content = (dto.content ?? []).map(mapTransaccionHistorialDto)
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

  return {
    content,
    totalElements,
    totalPages,
    size,
    number,
  }
}
