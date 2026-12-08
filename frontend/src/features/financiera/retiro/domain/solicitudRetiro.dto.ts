export type EstadoSolicitudRetiro = 'PENDIENTE' | 'APROBADA' | 'RECHAZADA'
export type TipoWalletRetiro = 'WALLET_DIVIDENDO' | 'WALLET_COMISION'

export type CrearSolicitudRetiroDto = {
  walletId: number
  monto: number
}

export type SolicitudRetiroDto = {
  id: number | null
  tipoSolicitud: 'RETIRO' | null
  monto: number | null
  comision: number | null
  montoNeto: number | null
  estadoSolicitud: EstadoSolicitudRetiro | null
  descripcion: string | null
  fechaSolicitud: string | number[] | null
  walletId: number | null
  tipoWallet: TipoWalletRetiro | null
  usuarioId: number | null
  username: string | null
}
