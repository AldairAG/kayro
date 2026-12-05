import type { EstadoSolicitud, TipoPaquete } from './solicitudCompraPaquete.dto'

export type SolicitudCompraPaquete = {
  id: number
  tipoPaquete: TipoPaquete | null
  monto: number
  estado: EstadoSolicitud
  descripcion: string
  fechaSolicitud: string | null
}
