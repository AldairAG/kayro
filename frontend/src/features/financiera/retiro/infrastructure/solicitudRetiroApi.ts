import { apiBase } from '../../../../app/api/apiBase'
import type { CrearSolicitudRetiroDto, SolicitudRetiroDto } from '../domain/solicitudRetiro.dto'
import type { SolicitudRetiro } from '../domain/solicitudRetiro.types'
import { mapSolicitudRetiroDto } from './solicitudRetiro.mapper'

const BASE_PATH = '/financiero/solicitudes/retiro'

export async function crearSolicitudRetiro(
  request: CrearSolicitudRetiroDto,
): Promise<SolicitudRetiro> {
  const response = await apiBase.post<SolicitudRetiroDto>(BASE_PATH, request)

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo crear la solicitud de retiro.')
  }

  return mapSolicitudRetiroDto(response.data)
}

export async function obtenerMisSolicitudesRetiro(): Promise<SolicitudRetiro[]> {
  const response = await apiBase.get<SolicitudRetiroDto[]>(`${BASE_PATH}/mias`)

  if (!response.success || !Array.isArray(response.data)) {
    throw new Error(response.message || 'El servidor devolvió solicitudes de retiro inválidas.')
  }

  return response.data.map(mapSolicitudRetiroDto)
}
