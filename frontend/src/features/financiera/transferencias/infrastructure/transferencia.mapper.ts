import type { TransferenciaDto } from '../domain/transferencia.dto'
import type { Transferencia } from '../domain/transferencia.types'

function mapDate(value: TransferenciaDto['fecha']): string | null {
  if (!value) return null
  if (typeof value === 'string') return value

  const [year, month = 1, day = 1, hour = 0, minute = 0, second = 0, nanosecond = 0] = value
  const date = new Date(
    year,
    month - 1,
    day,
    hour,
    minute,
    second,
    Math.floor(nanosecond / 1_000_000),
  )

  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export function mapTransferenciaDto(dto: TransferenciaDto): Transferencia {
  return {
    monto: dto.monto ?? 0,
    fecha: mapDate(dto.fecha),
    remitenteId: dto.remitenteId,
    remitenteUsername: dto.remitenteUsername ?? '',
    walletOrigenId: dto.walletOrigenId,
    tipoWalletOrigen: dto.tipoWalletOrigen,
    saldoAnteriorOrigen: dto.saldoAnteriorOrigen ?? 0,
    saldoPosteriorOrigen: dto.saldoPosteriorOrigen ?? 0,
    transaccionEgresoId: dto.transaccionEgresoId,
    destinatarioId: dto.destinatarioId,
    destinatarioUsername: dto.destinatarioUsername ?? '',
    walletDestinoId: dto.walletDestinoId,
    tipoWalletDestino: dto.tipoWalletDestino,
    saldoAnteriorDestino: dto.saldoAnteriorDestino ?? 0,
    saldoPosteriorDestino: dto.saldoPosteriorDestino ?? 0,
    transaccionIngresoId: dto.transaccionIngresoId,
  }
}
