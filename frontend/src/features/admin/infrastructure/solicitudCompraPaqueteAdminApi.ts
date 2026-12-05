import { apiBase } from '../../../app/api/apiBase'
import type { SolicitudCompraPaqueteDto, SolicitudesPageDto } from '../domain/solicitudCompraPaquete.dto'
import type { SolicitudCompraAdmin, SolicitudesPage } from '../domain/solicitudCompraPaquete.types'
import { mapSolicitudCompraAdminDto, mapSolicitudesPageDto } from './solicitudCompraPaquete.mapper'

const BASE_PATH = '/financiero/solicitudes/compra-paquete'

export async function obtenerSolicitudes(pagina: number, tamanio: number): Promise<SolicitudesPage> {
  const response = await apiBase.get<SolicitudesPageDto>(BASE_PATH, {
    params: { pagina, tamanio },
  })

  if (!response.success || !response.data || !Array.isArray(response.data.content)) {
    throw new Error(response.message || 'El servidor devolvió solicitudes inválidas.')
  }

  return mapSolicitudesPageDto(response.data)
}

async function cambiarEstado(
  solicitudId: number,
  accion: 'aprobar' | 'rechazar',
): Promise<SolicitudCompraAdmin> {
  const response = await apiBase.patch<SolicitudCompraPaqueteDto>(
    `${BASE_PATH}/${solicitudId}/${accion}`,
  )

  if (!response.success || !response.data) {
    throw new Error(response.message || `No se pudo ${accion} la solicitud.`)
  }

  return mapSolicitudCompraAdminDto(response.data)
}

export function aprobarSolicitud(solicitudId: number): Promise<SolicitudCompraAdmin> {
  return cambiarEstado(solicitudId, 'aprobar')
}

export function rechazarSolicitud(solicitudId: number): Promise<SolicitudCompraAdmin> {
  return cambiarEstado(solicitudId, 'rechazar')
}
