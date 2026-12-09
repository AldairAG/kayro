import { apiBase } from '../../../../app/api/apiBase'
import type { FiltroUsuariosDto, UsuarioActualDto, UsuarioDto } from '../domain/usuario.dto'
import type { Usuario, UsuarioActual } from '../domain/usuario.types'
import { mapUsuarioActualDto, mapUsuarioDto } from './usuario.mapper'

const pageSize = 100

export async function obtenerUsuarios(): Promise<Usuario[]> {
  const usuarios: Usuario[] = []
  let pagina = 0

  while (true) {
    const filtro: FiltroUsuariosDto = {
      busqueda: '',
      pagina,
      tamanio: pageSize,
      ordenarPor: 'username',
      direccion: 'ASC',
    }
    const response = await apiBase.get<UsuarioDto[]>('/usuario/', { params: filtro })

    if (!response.success || !Array.isArray(response.data)) {
      throw new Error(response.message || 'El servidor devolvió una lista de usuarios inválida.')
    }

    usuarios.push(...response.data.map(mapUsuarioDto))
    if (response.data.length < pageSize) {
      return usuarios
    }

    pagina += 1
  }
}

export async function obtenerUsuarioActual(): Promise<UsuarioActual> {
  const response = await apiBase.get<UsuarioActualDto>('/usuario/me')

  if (!response.success || !response.data) {
    throw new Error(response.message || 'No se pudo cargar el usuario actual.')
  }

  return mapUsuarioActualDto(response.data)
}
