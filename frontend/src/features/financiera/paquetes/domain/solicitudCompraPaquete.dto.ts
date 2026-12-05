export type TipoPaquete = 'TIPO0' | 'TIPO1' | 'TIPO2' | 'TIPO3' | 'TIPO4' | 'TIPO5' | 'TIPO6'

export type EstadoSolicitud = 'PENDIENTE' | 'APROBADA' | 'RECHAZADA'

export type SolicitudCompraPaqueteRequestDto = {
  tipoPaquete: TipoPaquete
}

export type SolicitudCompraPaqueteDto = {
  id?: number | null
  tipoSolicitud?: string | null
  tipoPaquete?: TipoPaquete | null
  monto?: number | null
  estadoSolicitud?: EstadoSolicitud | null
  descripcion?: string | null
  fechaSolicitud?: string | number[] | null
  usuarioId?: number | null
  username?: string | null
}
