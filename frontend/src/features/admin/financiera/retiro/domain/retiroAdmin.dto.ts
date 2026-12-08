import type { SolicitudRetiroDto } from '../../../../financiera/retiro/domain/solicitudRetiro.dto'

export type SolicitudesRetiroPageMetadataDto = {
  totalElements?: number
  totalPages?: number
  size?: number
  number?: number
}

export type SolicitudesRetiroPageDto = {
  content?: SolicitudRetiroDto[]
  page?: SolicitudesRetiroPageMetadataDto
} & SolicitudesRetiroPageMetadataDto

export type ObtenerSolicitudesRetiroArgs = {
  pagina: number
  tamanio: number
}

export type AccionSolicitudRetiro = 'aprobar' | 'rechazar'

export type AccionSolicitudRetiroArgs = {
  solicitudId: number
  accion: AccionSolicitudRetiro
}
