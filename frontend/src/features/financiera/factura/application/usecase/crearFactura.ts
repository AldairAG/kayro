import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { CrearFacturaRequestDto } from '../../domain/factura.dto'
import type { Factura } from '../../domain/factura.types'
import { crearFactura as crearFacturaRequest } from '../../infrastructure/facturaApi'

export const crearFactura = createAsyncThunk<
  Factura,
  CrearFacturaRequestDto,
  { rejectValue: string; state: RootState }
>(
  'facturas/crear',
  async (request, { rejectWithValue }) => {
    try {
      return await crearFacturaRequest(request)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al crear la factura.',
      )
    }
  },
  {
    condition: (_, { getState }) => getState().facturas.crearStatus !== 'loading',
  },
)
