import type { SolicitudCompraPaqueteDto } from '../domain/solicitudCompraPaquete.dto'
import type { SolicitudCompraPaquete } from '../domain/solicitudCompraPaquete.types'

export function mapFechaSolicitud(value: SolicitudCompraPaqueteDto['fechaSolicitud']): string | null {
  if (!value) return null
  if (typeof value === 'string') return value

  const [year, month = 1, day = 1, hour = 0, minute = 0, second = 0] = value
  return new Date(year, month - 1, day, hour, minute, second).toISOString()
}

export function mapSolicitudCompraPaqueteDto(dto: SolicitudCompraPaqueteDto): SolicitudCompraPaquete {
  return {
    id: dto.id ?? 0,
    tipoPaquete: dto.tipoPaquete ?? null,
    monto: dto.monto ?? 0,
    estado: dto.estadoSolicitud ?? 'PENDIENTE',
    descripcion: dto.descripcion ?? '',
    fechaSolicitud: mapFechaSolicitud(dto.fechaSolicitud),
  }
}
