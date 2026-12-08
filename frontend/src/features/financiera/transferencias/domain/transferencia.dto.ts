export type TipoWalletTransferencia = 'WALLET_DIVIDENDO' | 'WALLET_COMISION'

export type TransferenciaRequestDto = {
  username: string
  walletId: number
  monto: number
}

export type TransferenciaDto = {
  monto: number | null
  fecha: string | number[] | null
  remitenteId: number | null
  remitenteUsername: string | null
  walletOrigenId: number | null
  tipoWalletOrigen: TipoWalletTransferencia | null
  saldoAnteriorOrigen: number | null
  saldoPosteriorOrigen: number | null
  transaccionEgresoId: number | null
  destinatarioId: number | null
  destinatarioUsername: string | null
  walletDestinoId: number | null
  tipoWalletDestino: TipoWalletTransferencia | null
  saldoAnteriorDestino: number | null
  saldoPosteriorDestino: number | null
  transaccionIngresoId: number | null
}
