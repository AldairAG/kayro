import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../../store'
import type { ObtenerSolicitudesRetiroArgs } from '../../domain/retiroAdmin.dto'
import type { SolicitudesRetiroPage } from '../../domain/retiroAdmin.types'
import { obtenerSolicitudesRetiroAdmin as obtenerSolicitudesRequest } from '../../infrastructure/retiroAdminApi'

export const obtenerSolicitudesRetiroAdmin = createAsyncThunk<
  SolicitudesRetiroPage,
  ObtenerSolicitudesRetiroArgs,
  { rejectValue: string; state: RootState }
>(
  'adminRetiros/obtenerSolicitudes',
  async (query, { rejectWithValue }) => {
    try {
      return await obtenerSolicitudesRequest(query)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : 'Ocurrió un error al cargar las solicitudes de retiro.',
      )
    }
  },
  {
    condition: ({ pagina, tamanio }, { getState }) => {
      const state = (getState() as unknown as {
        adminRetiros: {
          status: string
          query: ObtenerSolicitudesRetiroArgs
        }
      }).adminRetiros

      return state.status !== 'loading' ||
        state.query.pagina !== pagina ||
        state.query.tamanio !== tamanio
    },
  },
)
