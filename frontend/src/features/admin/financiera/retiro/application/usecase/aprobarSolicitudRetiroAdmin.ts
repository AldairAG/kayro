import { createAsyncThunk } from '@reduxjs/toolkit'
import type { SolicitudRetiroAdmin } from '../../domain/retiroAdmin.types'
import { aprobarSolicitudRetiroAdmin as aprobarSolicitudRequest } from '../../infrastructure/retiroAdminApi'

export const aprobarSolicitudRetiroAdmin = createAsyncThunk<
  SolicitudRetiroAdmin,
  number,
  { rejectValue: string }
>(
  'adminRetiros/aprobarSolicitud',
  async (solicitudId, { rejectWithValue }) => {
    try {
      return await aprobarSolicitudRequest(solicitudId)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : 'No se pudo aprobar la solicitud de retiro.',
      )
    }
  },
)
