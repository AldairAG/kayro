import type { FacturaDto } from '../domain/factura.dto'
import type { Factura } from '../domain/factura.types'

function mapDate(value: string | number[] | null): string | null {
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

export function mapFacturaDto(dto: FacturaDto): Factura {
  return {
    id: dto.id ?? 0,
    codigo: dto.codigo ?? '',
    monto: dto.monto ?? 0,
    tipoPaquete: dto.tipoPaquete,
    estado: dto.estadoSolicitud ?? 'PENDIENTE',
    createdAt: mapDate(dto.createdAt),
    updatedAt: mapDate(dto.updatedAt),
    beneficiarioId: dto.beneficiarioId,
    beneficiarioUsername: dto.beneficiarioUsername,
    pagadorId: dto.pagadorId,
    pagadorUsername: dto.pagadorUsername,
  }
}
