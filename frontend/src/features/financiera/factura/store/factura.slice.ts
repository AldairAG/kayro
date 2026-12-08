import { createSlice } from '@reduxjs/toolkit'
import { logout } from '../../../identidad/auth/store/auth.slice'
import { obtenerMisFacturas } from '../application/query/obtenerMisFacturas'
import { crearFactura } from '../application/usecase/crearFactura'
import { pagarFactura } from '../application/usecase/pagarFactura'
import type { Factura } from '../domain/factura.types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type FacturaState = {
  mias: Factura[]
  miasStatus: RequestStatus
  miasError: string | null
  crearStatus: RequestStatus
  crearError: string | null
  ultimaFactura: Factura | null
  pagarStatus: RequestStatus
  pagarError: string | null
  facturaPagada: Factura | null
}

const initialState: FacturaState = {
  mias: [],
  miasStatus: 'idle',
  miasError: null,
  crearStatus: 'idle',
  crearError: null,
  ultimaFactura: null,
  pagarStatus: 'idle',
  pagarError: null,
  facturaPagada: null,
}

const facturaSlice = createSlice({
  name: 'facturas',
  initialState,
  reducers: {
    clearCrearFacturaFeedback(state) {
      state.crearStatus = 'idle'
      state.crearError = null
      state.ultimaFactura = null
    },
    clearPagarFacturaFeedback(state) {
      state.pagarStatus = 'idle'
      state.pagarError = null
      state.facturaPagada = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(obtenerMisFacturas.pending, (state) => {
        state.miasStatus = 'loading'
        state.miasError = null
      })
      .addCase(obtenerMisFacturas.fulfilled, (state, action) => {
        state.mias = action.payload
        state.miasStatus = 'succeeded'
        state.miasError = null
      })
      .addCase(obtenerMisFacturas.rejected, (state, action) => {
        state.miasStatus = 'failed'
        state.miasError =
          action.payload ?? action.error.message ?? 'No se pudieron cargar tus facturas.'
      })
      .addCase(crearFactura.pending, (state) => {
        state.crearStatus = 'loading'
        state.crearError = null
        state.ultimaFactura = null
      })
      .addCase(crearFactura.fulfilled, (state, action) => {
        state.ultimaFactura = action.payload
        state.mias = [
          action.payload,
          ...state.mias.filter((factura) => factura.id !== action.payload.id),
        ]
        state.miasStatus = 'succeeded'
        state.crearStatus = 'succeeded'
        state.crearError = null
      })
      .addCase(crearFactura.rejected, (state, action) => {
        state.crearStatus = 'failed'
        state.crearError =
          action.payload ?? action.error.message ?? 'No se pudo crear la factura.'
      })
      .addCase(pagarFactura.pending, (state) => {
        state.pagarStatus = 'loading'
        state.pagarError = null
        state.facturaPagada = null
      })
      .addCase(pagarFactura.fulfilled, (state, action) => {
        state.facturaPagada = action.payload
        state.pagarStatus = 'succeeded'
        state.pagarError = null
        state.mias = state.mias.map((factura) =>
          factura.id === action.payload.id ? action.payload : factura,
        )
      })
      .addCase(pagarFactura.rejected, (state, action) => {
        state.pagarStatus = 'failed'
        state.pagarError =
          action.payload ?? action.error.message ?? 'No se pudo pagar la factura.'
      })
      .addCase(logout, () => initialState)
  },
})

export const { clearCrearFacturaFeedback, clearPagarFacturaFeedback } = facturaSlice.actions
export default facturaSlice.reducer
