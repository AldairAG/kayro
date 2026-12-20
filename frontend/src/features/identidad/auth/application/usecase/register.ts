import { createAsyncThunk } from '@reduxjs/toolkit'
import type { AuthSessionDto } from '../../domain/auth.dto'
import { register as registerRequest } from '../../infrastructure/authApi'
import { storeAuthToken } from '../../infrastructure/authTokenStorage'
import { getRoleFromJwt } from '../../infrastructure/jwtRole'

export type RegisterCredentials = {
  nombre: string
  username: string
  email: string
  password: string
  patrocinador: string
}

export const registerUser = createAsyncThunk<
  AuthSessionDto,
  RegisterCredentials,
  { rejectValue: string }
>('auth/register', async (credentials, { rejectWithValue }) => {
  try {
    if (/\s/.test(credentials.username) || /\s/.test(credentials.email)) {
      return rejectWithValue('El nombre de usuario y el correo electrónico no pueden contener espacios.')
    }

    const normalizedCredentials = {
      ...credentials,
      email: credentials.email.toLowerCase(),
    }
    const response = await registerRequest(normalizedCredentials)
    const session = {
      ...response.data,
      username: credentials.username,
      rol: getRoleFromJwt(response.data.token),
    }
    storeAuthToken(session.token, false)
    return session
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Ocurrió un error al crear la cuenta.',
    )
  }
})
