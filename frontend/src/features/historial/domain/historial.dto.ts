export type ConceptoTransaccion =
  | 'DEPOSITO'
  | 'RETIRO_WALLET_DIVIDENDO'
  | 'RETIRO_WALLET_COMISION'
  | 'PAGO_DIVIDENDO'
  | 'PAGO_INTERES_COMPUESTO'
  | 'TRANSFERENCIA_INTERNA'
  | 'PAGO_FACTURA'

export type TipoTransaccion =
  | 'INGRESO'
  | 'RETIRO'
  | 'INGRESO_TRANSFERENCIA'
  | 'INGRESO_BONO'
  | 'EGRESO_TRANSFERENCIA'

export type TipoWallet = 'WALLET_DIVIDENDO' | 'WALLET_COMISION'
export type LocalDateTimeDto = string | number[] | null

export type TransaccionHistorialDto = {
  id: number
  concepto: ConceptoTransaccion
  tipo: TipoTransaccion
  monto: number | string | null
  saldoAnterior: number | string | null
  saldoPosterior: number | string | null
  descripcion: string | null
  createdAt: LocalDateTimeDto
  walletId: number | null
  walletNombre: string | null
  walletTipo: TipoWallet | null
}

export type HistorialPageMetadataDto = {
  totalElements?: number
  totalPages?: number
  size?: number
  number?: number
}

export type HistorialPageDto = {
  content?: TransaccionHistorialDto[]
  page?: HistorialPageMetadataDto
} & HistorialPageMetadataDto

export type HistorialQueryDto = {
  fechaInicio?: string
  fechaFin?: string
  concepto?: ConceptoTransaccion
  pagina: number
  tamanio: number
}
