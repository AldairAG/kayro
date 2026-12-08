import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { CrearSolicitudRetiroDto } from '../../domain/solicitudRetiro.dto'
import type { SolicitudRetiro } from '../../domain/solicitudRetiro.types'
import { crearSolicitudRetiro as crearSolicitudRetiroRequest } from '../../infrastructure/solicitudRetiroApi'

export const crearSolicitudRetiro = createAsyncThunk<
  SolicitudRetiro,
  CrearSolicitudRetiroDto,
  { rejectValue: string; state: RootState }
>(
  'retiro/crearSolicitud',
  async (request, { rejectWithValue }) => {
    try {
      return await crearSolicitudRetiroRequest(request)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al solicitar el retiro.',
      )
    }
  },
  {
    condition: (_, { getState }) => getState().retiro.status !== 'loading',
  },
)
