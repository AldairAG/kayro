import type { TipoWalletTransferencia } from './transferencia.dto'

export type Transferencia = {
  monto: number
  fecha: string | null
  remitenteId: number | null
  remitenteUsername: string
  walletOrigenId: number | null
  tipoWalletOrigen: TipoWalletTransferencia | null
  saldoAnteriorOrigen: number
  saldoPosteriorOrigen: number
  transaccionEgresoId: number | null
  destinatarioId: number | null
  destinatarioUsername: string
  walletDestinoId: number | null
  tipoWalletDestino: TipoWalletTransferencia | null
  saldoAnteriorDestino: number
  saldoPosteriorDestino: number
  transaccionIngresoId: number | null
}
