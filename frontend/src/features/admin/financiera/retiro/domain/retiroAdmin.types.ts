import type { SolicitudRetiro } from '../../../../financiera/retiro/domain/solicitudRetiro.types'
import type { SolicitudRetiroDto } from '../../../../financiera/retiro/domain/solicitudRetiro.dto'

export type SolicitudRetiroAdmin = SolicitudRetiro & {
  tipoSolicitud: SolicitudRetiroDto['tipoSolicitud']
  usuarioId: number | null
  username: string | null
}

export type SolicitudesRetiroPage = {
  content: SolicitudRetiroAdmin[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}
