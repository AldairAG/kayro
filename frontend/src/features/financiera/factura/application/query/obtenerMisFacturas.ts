import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { Factura } from '../../domain/factura.types'
import { obtenerMisFacturas as obtenerMisFacturasRequest } from '../../infrastructure/facturaApi'

export const obtenerMisFacturas = createAsyncThunk<
  Factura[],
  void,
  { rejectValue: string; state: RootState }
>(
  'facturas/obtenerMias',
  async (_, { rejectWithValue }) => {
    try {
      return await obtenerMisFacturasRequest()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al cargar tus facturas.',
      )
    }
  },
  {
    condition: (_, { getState }) => getState().facturas.miasStatus !== 'loading',
  },
)
