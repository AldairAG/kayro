import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { UsuarioActual } from '../../domain/usuario.types'
import { obtenerUsuarioActual as obtenerUsuarioActualRequest } from '../../infrastructure/usuarioApi'

export const obtenerUsuarioActual = createAsyncThunk<
  UsuarioActual,
  void,
  { rejectValue: string; state: RootState }
>(
  'usuario/obtenerActual',
  async (_, { rejectWithValue }) => {
    try {
      return await obtenerUsuarioActualRequest()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al cargar el usuario actual.',
      )
    }
  },
  {
    condition: (_, { getState }) => {
      const { currentUserStatus } = getState().usuario
      return currentUserStatus !== 'loading'
    },
  },
)
