import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SolicitudRetiroAdmin } from '../../domain/retiroAdmin.types'
import { rechazarSolicitudRetiroAdmin as rechazarSolicitudRequest } from '../../infrastructure/retiroAdminApi'

export const rechazarSolicitudRetiroAdmin = createAsyncThunk<
  SolicitudRetiroAdmin,
  number,
  { rejectValue: string }
>(
  'adminRetiros/rechazarSolicitud',
  async (solicitudId, { rejectWithValue }) => {
    try {
      return await rechazarSolicitudRequest(solicitudId)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : 'No se pudo rechazar la solicitud de retiro.',
      )
    }
  },
)
