import { apiBase } from '../../../../app/api/apiBase'
import type {
  CrearFacturaRequestDto,
  FacturaDto,
  PagarFacturaRequestDto,
} from '../domain/factura.dto'
import type { Factura } from '../domain/factura.types'
import { mapFacturaDto } from './factura.mapper'

const BASE_PATH = '/financiero/facturas'

export async function crearFactura(request: CrearFacturaRequestDto): Promise<Factura> {
  const response = await apiBase.post<FacturaDto>(BASE_PATH, request)

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo crear la factura.')
  }

  return mapFacturaDto(response.data)
}

export async function pagarFactura(request: PagarFacturaRequestDto): Promise<Factura> {
  const response = await apiBase.post<FacturaDto>(`${BASE_PATH}/pagar`, request, {
    headers: { 'Accept-Language': 'es' },
  })

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo pagar la factura.')
  }

  return mapFacturaDto(response.data)
}

export async function obtenerMisFacturas(): Promise<Factura[]> {
  const response = await apiBase.get<FacturaDto[]>(`${BASE_PATH}/mias`)

  if (!response.success || !Array.isArray(response.data)) {
    throw new Error(response.message || 'El servidor devolvió facturas inválidas.')
  }

  return response.data.map(mapFacturaDto)
}
