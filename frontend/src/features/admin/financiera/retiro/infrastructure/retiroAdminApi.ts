import { apiBase } from '../../../../../app/api/apiBase'
import type { SolicitudRetiroDto } from '../../../../financiera/retiro/domain/solicitudRetiro.dto'
import type { ObtenerSolicitudesRetiroArgs } from '../domain/retiroAdmin.dto'
import type { SolicitudRetiroAdmin, SolicitudesRetiroPage } from '../domain/retiroAdmin.types'
import { mapSolicitudRetiroAdminDto, mapSolicitudesRetiroPageDto } from './retiroAdmin.mapper'
import type { SolicitudesRetiroPageDto } from '../domain/retiroAdmin.dto'

const BASE_PATH = '/financiero/solicitudes/retiro'

export async function obtenerSolicitudesRetiroAdmin(
  query: ObtenerSolicitudesRetiroArgs,
): Promise<SolicitudesRetiroPage> {
  const response = await apiBase.get<SolicitudesRetiroPageDto>(BASE_PATH, {
    params: query,
  })

  if (!response.success || !response.data || !Array.isArray(response.data.content)) {
    throw new Error(response.message || 'El servidor devolvió solicitudes de retiro inválidas.')
  }

  return mapSolicitudesRetiroPageDto(response.data)
}

async function cambiarEstadoSolicitudRetiro(
  solicitudId: number,
  accion: 'aprobar' | 'rechazar',
): Promise<SolicitudRetiroAdmin> {
  const response = await apiBase.patch<SolicitudRetiroDto>(
    `${BASE_PATH}/${solicitudId}/${accion}`,
  )

  if (!response.success || !response.data) {
    throw new Error(response.message || `No se pudo ${accion} la solicitud de retiro.`)
  }

  return mapSolicitudRetiroAdminDto(response.data)
}

export function aprobarSolicitudRetiroAdmin(solicitudId: number): Promise<SolicitudRetiroAdmin> {
  return cambiarEstadoSolicitudRetiro(solicitudId, 'aprobar')
}

export function rechazarSolicitudRetiroAdmin(solicitudId: number): Promise<SolicitudRetiroAdmin> {
  return cambiarEstadoSolicitudRetiro(solicitudId, 'rechazar')
}
