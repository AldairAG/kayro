import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../../store'
import { obtenerMisFacturas } from '../../application/query/obtenerMisFacturas'
import { crearFactura } from '../../application/usecase/crearFactura'
import { pagarFactura } from '../../application/usecase/pagarFactura'
import type { TipoPaqueteFactura } from '../../domain/factura.dto'
import { clearCrearFacturaFeedback, clearPagarFacturaFeedback } from '../../store/factura.slice'
import { obtenerUsuarioActual } from '../../../../identidad/usuario/application/query/obtenerUsuarioActual'

export function useFacturas() {
  const dispatch = useDispatch<AppDispatch>()
  const facturas = useSelector((state: RootState) => state.facturas)
  const usuario = useSelector((state: RootState) => state.usuario)

  return {
    ...facturas,
    wallets: usuario.currentUser?.wallets ?? [],
    currentUserStatus: usuario.currentUserStatus,
    currentUserError: usuario.currentUserError,
    cargarUsuario: useCallback(() => dispatch(obtenerUsuarioActual()), [dispatch]),
    cargarMias: useCallback(() => dispatch(obtenerMisFacturas()), [dispatch]),
    crear: useCallback(
      (tipoPaquete: TipoPaqueteFactura) => dispatch(crearFactura({ tipoPaquete })),
      [dispatch],
    ),
    pagar: useCallback(
      (codigo: string, walletId: number) => dispatch(pagarFactura({ codigo, walletId })),
      [dispatch],
    ),
    clearCrearFeedback: useCallback(() => dispatch(clearCrearFacturaFeedback()), [dispatch]),
    clearPagarFeedback: useCallback(() => dispatch(clearPagarFacturaFeedback()), [dispatch]),
  }
}
