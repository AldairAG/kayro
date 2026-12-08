import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../auth/store/auth.slice'
import { loginUser } from '../../auth/application/usecase/login'
import { registerUser } from '../../auth/application/usecase/register'
import { obtenerUsuarios } from '../application/query/obtenerUsuarios'
import { obtenerUsuarioActual } from '../application/query/obtenerUsuarioActual'
import type { Usuario, UsuarioActual } from '../domain/usuario.types'

type UsuarioState = {
  data: Usuario[]
  currentUser: UsuarioActual | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  currentUserStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  currentUserError: string | null
}

const initialState: UsuarioState = {
  data: [],
  status: 'idle',
  error: null,
  currentUser: null,
  currentUserStatus: 'idle',
  currentUserError: null,
}

const usuarioSlice = createSlice({
  name: 'usuario',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(obtenerUsuarios.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(obtenerUsuarios.fulfilled, (state, action) => {
        state.data = action.payload
        state.status = 'succeeded'
        state.error = null
      })
      .addCase(obtenerUsuarios.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message ?? 'No se pudieron cargar los usuarios.'
      })
      .addCase(obtenerUsuarioActual.pending, (state) => {
        state.currentUserStatus = 'loading'
        state.currentUserError = null
      })
      .addCase(obtenerUsuarioActual.fulfilled, (state, action) => {
        state.currentUser = action.payload
        state.currentUserStatus = 'succeeded'
        state.currentUserError = null
      })
      .addCase(obtenerUsuarioActual.rejected, (state, action) => {
        state.currentUser = null
        state.currentUserStatus = 'failed'
        state.currentUserError =
          action.payload ?? action.error.message ?? 'No se pudo cargar el usuario actual.'
      })
      .addCase(loginUser.pending, (state) => {
        state.currentUser = null
        state.currentUserStatus = 'idle'
        state.currentUserError = null
      })
      .addCase(registerUser.pending, (state) => {
        state.currentUser = null
        state.currentUserStatus = 'idle'
        state.currentUserError = null
      })
      .addCase(logout, () => initialState)
  },
})

export default usuarioSlice.reducer
