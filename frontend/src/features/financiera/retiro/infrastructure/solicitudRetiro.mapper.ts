import type { SolicitudRetiroDto } from '../domain/solicitudRetiro.dto'
import type { SolicitudRetiro } from '../domain/solicitudRetiro.types'

export function mapFechaSolicitud(value: SolicitudRetiroDto['fechaSolicitud']): string | null {
  if (!value) return null
  if (typeof value === 'string') return value

  const [year, month = 1, day = 1, hour = 0, minute = 0, second = 0, nanosecond = 0] = value
  return new Date(
    year,
    month - 1,
    day,
    hour,
    minute,
    second,
    Math.floor(nanosecond / 1_000_000),
  ).toISOString()
}

export function mapSolicitudRetiroDto(dto: SolicitudRetiroDto): SolicitudRetiro {
  return {
    id: dto.id ?? 0,
    monto: dto.monto ?? 0,
    comision: dto.comision ?? 0,
    montoNeto: dto.montoNeto ?? 0,
    estado: dto.estadoSolicitud ?? 'PENDIENTE',
    descripcion: dto.descripcion ?? '',
    fechaSolicitud: mapFechaSolicitud(dto.fechaSolicitud),
    walletId: dto.walletId ?? 0,
    tipoWallet: dto.tipoWallet,
  }
}
