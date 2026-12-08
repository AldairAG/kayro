export type Usuario = {
  id: number | null
  username: string
  email: string
  nombre: string
  apellidos: string
}

export type UsuarioActual = Usuario & {
  fechaRegistro: string | null
  visible: boolean
  rango: 'RANGO_0' | 'RANGO_1' | 'RANGO_2' | null
  rol: 'USUARIO' | 'ADMINISTRADOR' | null
  createdAt: string | null
  perfil: {
    id: number | null
    nombre: string | null
    apellidos: string | null
    telefono: string | null
    pais: string | null
    lada: string | null
    fotoPerfilName: string | null
  } | null
  wallets: {
    id: number
    nombre: string | null
    tipo: 'WALLET_DIVIDENDO' | 'WALLET_COMISION' | null
    saldo: number | null
    activo: boolean | null
    esInteresCompuesto: boolean | null
    updatedAt: string | null
    createdAt: string | null
  }[]
}
