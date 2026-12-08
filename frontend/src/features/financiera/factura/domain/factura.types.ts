import type { EstadoFactura, TipoPaqueteFactura } from './factura.dto'

export type Factura = {
  id: number
  codigo: string
  monto: number
  tipoPaquete: TipoPaqueteFactura | null
  estado: EstadoFactura
  createdAt: string | null
  updatedAt: string | null
  beneficiarioId: number | null
  beneficiarioUsername: string | null
  pagadorId: number | null
  pagadorUsername: string | null
}
