import { apiBase } from '../../../../app/api/apiBase'
import type { TransferenciaDto, TransferenciaRequestDto } from '../domain/transferencia.dto'
import type { Transferencia } from '../domain/transferencia.types'
import { mapTransferenciaDto } from './transferencia.mapper'

export async function transferir(
  request: TransferenciaRequestDto,
): Promise<Transferencia> {
  const response = await apiBase.post<TransferenciaDto>('/financiero/transferencias', request)

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo realizar la transferencia.')
  }

  return mapTransferenciaDto(response.data)
}
