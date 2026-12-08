import { apiBase } from '../../../app/api/apiBase'
import type { HistorialPageDto, HistorialQueryDto } from '../domain/historial.dto'
import type { HistorialPage } from '../domain/historial.types'
import { mapHistorialPageDto } from './historial.mapper'

export async function obtenerHistorialTransacciones(
  query: HistorialQueryDto,
): Promise<HistorialPage> {
  const params = new URLSearchParams({
    pagina: String(query.pagina),
    tamanio: String(query.tamanio),
  })

  if (query.fechaInicio) params.set('fechaInicio', query.fechaInicio)
  if (query.fechaFin) params.set('fechaFin', query.fechaFin)
  if (query.concepto) params.set('concepto', query.concepto)

  const response = await apiBase.get<HistorialPageDto>(
    `/historial/mis-transacciones?${params.toString()}`,
  )

  if (!response.success || !response.data || !Array.isArray(response.data.content)) {
    throw new Error(response.message || 'El servidor devolvió un historial inválido.')
  }

  return mapHistorialPageDto(response.data)
}
