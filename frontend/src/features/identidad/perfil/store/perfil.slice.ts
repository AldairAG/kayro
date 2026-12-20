import { createSlice } from '@reduxjs/toolkit'
import { loginUser } from '../../auth/application/usecase/login'
import { registerUser } from '../../auth/application/usecase/register'
import { logout } from '../../auth/store/auth.slice'
import { actualizarPerfil } from '../application/usecase/actualizarPerfil'
import { obtenerUsuarioActual } from '../../usuario/application/query/obtenerUsuarioActual'
import type { Perfil } from '../domain/perfil.types'

type PerfilState = {
  data: Perfil | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: PerfilState = {
  data: null,
  status: 'idle',
  error: null,
}

const perfilSlice = createSlice({
  name: 'perfil',
  initialState,
  reducers: {
    clearPerfilFeedback(state) {
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(actualizarPerfil.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(actualizarPerfil.fulfilled, (state, action) => {
        state.data = action.payload
        state.status = 'succeeded'
        state.error = null
      })
      .addCase(actualizarPerfil.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'No se pudo actualizar el perfil.'
      })
      .addCase(loginUser.pending, () => initialState)
      .addCase(registerUser.pending, () => initialState)
      .addCase(obtenerUsuarioActual.fulfilled, (state, action) => {
        const usuario = action.payload
        state.data = {
          id: usuario.id ?? undefined,
          username: usuario.username,
          email: usuario.email,
          nombre: usuario.perfil?.nombre ?? '',
          apellidos: usuario.perfil?.apellidos ?? '',
          telefono: usuario.perfil?.telefono ?? '',
          pais: usuario.perfil?.pais ?? '',
          lada: usuario.perfil?.lada ?? '',
        }
        state.status = 'idle'
        state.error = null
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearPerfilFeedback } = perfilSlice.actions
export default perfilSlice.reducer