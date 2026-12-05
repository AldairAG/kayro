import { apiBase } from '../../../../app/api/apiBase'
import type {
  SolicitudCompraPaqueteDto,
  SolicitudCompraPaqueteRequestDto,
} from '../domain/solicitudCompraPaquete.dto'
import type { SolicitudCompraPaquete } from '../domain/solicitudCompraPaquete.types'
import { mapSolicitudCompraPaqueteDto } from './solicitudCompraPaquete.mapper'

const BASE_PATH = '/financiero/solicitudes/compra-paquete'

export async function crearSolicitud(
  request: SolicitudCompraPaqueteRequestDto,
): Promise<SolicitudCompraPaquete> {
  const response = await apiBase.post<SolicitudCompraPaqueteDto>(BASE_PATH, request)

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo crear la solicitud.')
  }

  return mapSolicitudCompraPaqueteDto(response.data)
}

export async function obtenerMisSolicitudes(): Promise<SolicitudCompraPaquete[]> {
  const response = await apiBase.get<SolicitudCompraPaqueteDto[]>(`${BASE_PATH}/mias`)

  if (!response.success || !Array.isArray(response.data)) {
    throw new Error(response.message || 'El servidor devolvió solicitudes inválidas.')
  }

  return response.data.map(mapSolicitudCompraPaqueteDto)
}
