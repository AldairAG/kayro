import type {
  ConceptoTransaccion,
  TipoTransaccion,
  TipoWallet,
} from './historial.dto'

export type TransaccionHistorial = {
  id: number
  concepto: ConceptoTransaccion
  tipo: TipoTransaccion
  monto: number | null
  saldoAnterior: number | null
  saldoPosterior: number | null
  descripcion: string | null
  createdAt: string | null
  walletId: number | null
  walletNombre: string | null
  walletTipo: TipoWallet | null
}

export type HistorialPage = {
  content: TransaccionHistorial[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}
