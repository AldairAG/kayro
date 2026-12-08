import type { SolicitudRetiroDto } from '../../../../financiera/retiro/domain/solicitudRetiro.dto'
import { mapSolicitudRetiroDto } from '../../../../financiera/retiro/infrastructure/solicitudRetiro.mapper'
import type { SolicitudRetiroAdmin, SolicitudesRetiroPage } from '../domain/retiroAdmin.types'
import type { SolicitudesRetiroPageDto } from '../domain/retiroAdmin.dto'

export function mapSolicitudRetiroAdminDto(dto: SolicitudRetiroDto): SolicitudRetiroAdmin {
  if (
    dto.id === null ||
    dto.monto === null ||
    dto.comision === null ||
    dto.montoNeto === null ||
    dto.estadoSolicitud === null ||
    dto.walletId === null
  ) {
    throw new Error('El servidor devolvió una solicitud de retiro incompleta.')
  }

  return {
    ...mapSolicitudRetiroDto(dto),
    tipoSolicitud: dto.tipoSolicitud,
    usuarioId: dto.usuarioId,
    username: dto.username,
  }
}

export function mapSolicitudesRetiroPageDto(dto: SolicitudesRetiroPageDto): SolicitudesRetiroPage {
  const content = (dto.content ?? []).map(mapSolicitudRetiroAdminDto)
  const metadata = dto.page ?? dto
  const { totalElements, totalPages, size, number } = metadata

  if (
    totalElements === undefined ||
    totalPages === undefined ||
    size === undefined ||
    number === undefined
  ) {
    throw new Error('El servidor devolvió metadatos de paginación incompletos.')
  }

  return { content, totalElements, totalPages, size, number }
}
