export type TipoPaqueteFactura =
  | 'TIPO0'
  | 'TIPO1'
  | 'TIPO2'
  | 'TIPO3'
  | 'TIPO4'
  | 'TIPO5'
  | 'TIPO6'

export type EstadoFactura = 'PENDIENTE' | 'APROBADA' | 'RECHAZADA'

export type CrearFacturaRequestDto = {
  tipoPaquete: TipoPaqueteFactura
}

export type PagarFacturaRequestDto = {
  codigo: string
  walletId: number
}

export type FacturaDto = {
  id: number | null
  codigo: string | null
  monto: number | null
  tipoPaquete: TipoPaqueteFactura | null
  estadoSolicitud: EstadoFactura | null
  createdAt: string | number[] | null
  updatedAt: string | number[] | null
  beneficiarioId: number | null
  beneficiarioUsername: string | null
  pagadorId: number | null
  pagadorUsername: string | null
}
