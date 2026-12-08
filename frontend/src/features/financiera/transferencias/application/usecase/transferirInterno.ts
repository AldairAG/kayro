import { createAsyncThunk } from '@reduxjs/toolkit'
import type { RootState } from '../../../../../store'
import type { TransferenciaRequestDto } from '../../domain/transferencia.dto'
import type { Transferencia } from '../../domain/transferencia.types'
import { transferir as transferirRequest } from '../../infrastructure/transferenciaApi'

export const transferirInterno = createAsyncThunk<
  Transferencia,
  TransferenciaRequestDto,
  { rejectValue: string; state: RootState }
>(
  'transferencias/transferirInterno',
  async (request, { rejectWithValue }) => {
    try {
      return await transferirRequest(request)
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ocurrió un error al realizar la transferencia.',
      )
    }
  },
  {
    condition: (_, { getState }) => getState().transferencias.status !== 'loading',
  },
)
