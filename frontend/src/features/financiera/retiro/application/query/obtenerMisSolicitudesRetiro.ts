import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { SolicitudRetiro } from '../../domain/solicitudRetiro.types'
import { obtenerMisSolicitudesRetiro as obtenerMisSolicitudesRetiroRequest } from '../../infrastructure/solicitudRetiroApi'

export const obtenerMisSolicitudesRetiro = createAsyncThunk<
  SolicitudRetiro[],
  void,
  { rejectValue: string; state: RootState }
>(
  'retiro/obtenerMisSolicitudes',
  async (_, { rejectWithValue }) => {
    try {
      return await obtenerMisSolicitudesRetiroRequest()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al cargar tus retiros.',
      )
    }
  },
  {
    condition: (_, { getState }) => getState().retiro.miasStatus !== 'loading',
  },
)
