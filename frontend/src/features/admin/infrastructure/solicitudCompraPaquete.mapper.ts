import type {
  SolicitudCompraPaqueteDto,
  SolicitudesPageDto,
  TipoPaquete,
} from '../domain/solicitudCompraPaquete.dto'
import type { SolicitudCompraAdmin, SolicitudesPage } from '../domain/solicitudCompraPaquete.types'

const packLabels: Record<TipoPaquete, string> = {
  TIPO0: 'Pack 0',
  TIPO1: 'Pack 300',
  TIPO2: 'Pack 700',
  TIPO3: 'Pack 1,200',
  TIPO4: 'Pack 3,000',
  TIPO5: 'Pack 10,000',
  TIPO6: 'Pack 30,000',
}

function mapFechaSolicitud(value: SolicitudCompraPaqueteDto['fechaSolicitud']): string | null {
  if (!value) return null
  if (typeof value === 'string') return value

  const [year, month = 1, day = 1, hour = 0, minute = 0, second = 0] = value
  return new Date(year, month - 1, day, hour, minute, second).toISOString()
}

export function mapSolicitudCompraAdminDto(dto: SolicitudCompraPaqueteDto): SolicitudCompraAdmin {
  const tipoPaquete = dto.tipoPaquete ?? null

  return {
    id: dto.id ?? 0,
    usuarioId: dto.usuarioId ?? null,
    username: dto.username ?? '—',
    tipoPaquete,
    pack: tipoPaquete ? packLabels[tipoPaquete] : dto.descripcion ?? '—',
    monto: dto.monto ?? 0,
    estado: dto.estadoSolicitud ?? 'PENDIENTE',
    descripcion: dto.descripcion ?? '',
    fechaSolicitud: mapFechaSolicitud(dto.fechaSolicitud),
  }
}

export function mapSolicitudesPageDto(dto: SolicitudesPageDto): SolicitudesPage {
  const content = (dto.content ?? []).map(mapSolicitudCompraAdminDto)
  const metadata = dto.page ?? dto

  return {
    content,
    totalElements: metadata.totalElements ?? content.length,
    totalPages: metadata.totalPages ?? 1,
    size: metadata.size ?? content.length,
    number: metadata.number ?? 0,
  }
}
