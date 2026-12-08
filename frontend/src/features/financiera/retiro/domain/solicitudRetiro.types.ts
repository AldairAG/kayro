import type { EstadoSolicitudRetiro, TipoWalletRetiro } from './solicitudRetiro.dto'

export type SolicitudRetiro = {
  id: number
  monto: number
  comision: number
  montoNeto: number
  estado: EstadoSolicitudRetiro
  descripcion: string
  fechaSolicitud: string | null
  walletId: number
  tipoWallet: TipoWalletRetiro | null
}
