import type { EstadoSolicitud, TipoPaquete } from './solicitudCompraPaquete.dto'

export type SolicitudCompraAdmin = {
  id: number
  usuarioId: number | null
  username: string
  tipoPaquete: TipoPaquete | null
  pack: string
  monto: number
  estado: EstadoSolicitud
  descripcion: string
  fechaSolicitud: string | null
}

export type SolicitudesPage = {
  content: SolicitudCompraAdmin[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}
