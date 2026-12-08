import type { UsuarioActualDto, UsuarioDto } from '../domain/usuario.dto'
import type { Usuario, UsuarioActual } from '../domain/usuario.types'

export function mapUsuarioDto(usuario: UsuarioDto): Usuario {
  return {
    id: usuario.id ?? null,
    username: usuario.username ?? '',
    email: usuario.email ?? '',
    nombre: usuario.perfil?.nombre ?? '',
    apellidos: usuario.perfil?.apellidos ?? '',
  }
}

export function mapUsuarioActualDto(usuario: UsuarioActualDto): UsuarioActual {
  return {
    id: usuario.id,
    username: usuario.username,
    email: usuario.email,
    nombre: usuario.perfil?.nombre ?? '',
    apellidos: usuario.perfil?.apellidos ?? '',
    fechaRegistro: usuario.fechaRegistro,
    visible: usuario.visible,
    rango: usuario.rango,
    rol: usuario.rol,
    createdAt: usuario.createdAt,
    perfil: usuario.perfil,
    wallets: usuario.wallets,
  }
}
