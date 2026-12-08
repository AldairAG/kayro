import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { PagarFacturaRequestDto } from '../../domain/factura.dto'
import type { Factura } from '../../domain/factura.types'
import { pagarFactura as pagarFacturaRequest } from '../../infrastructure/facturaApi'

export const pagarFactura = createAsyncThunk<
  Factura,
  PagarFacturaRequestDto,
  { rejectValue: string; state: RootState }
>(
  'facturas/pagar',
  async (request, { rejectWithValue }) => {
    try {
      return await pagarFacturaRequest(request)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al pagar la factura.',
      )
    }
  },
  {
    condition: (_, { getState }) => getState().facturas.pagarStatus !== 'loading',
  },
)
