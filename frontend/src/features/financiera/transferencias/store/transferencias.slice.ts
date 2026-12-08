import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../../identidad/auth/store/auth.slice'
import { transferirInterno } from '../application/usecase/transferirInterno'
import type { Transferencia } from '../domain/transferencia.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type TransferenciasState = {
  ultimaTransferencia: Transferencia | null
  status: RequestStatus
  error: string | null
}

const initialState: TransferenciasState = {
  ultimaTransferencia: null,
  status: 'idle',
  error: null,
}

const transferenciasSlice = createSlice({
  name: 'transferencias',
  initialState,
  reducers: {
    clearTransferenciaFeedback(state) {
      state.ultimaTransferencia = null
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(transferirInterno.pending, (state) => {
        state.status = 'loading'
        state.error = null
        state.ultimaTransferencia = null
      })
      .addCase(transferirInterno.fulfilled, (state, action) => {
        state.ultimaTransferencia = action.payload
        state.status = 'succeeded'
        state.error = null
      })
      .addCase(transferirInterno.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          action.payload ?? action.error.message ?? 'No se pudo realizar la transferencia.'
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearTransferenciaFeedback } = transferenciasSlice.actions
export default transferenciasSlice.reducer
