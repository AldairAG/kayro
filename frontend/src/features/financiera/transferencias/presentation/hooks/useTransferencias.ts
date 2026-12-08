import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../../store'
import { transferirInterno } from '../../application/usecase/transferirInterno'
import type { TransferenciaRequestDto } from '../../domain/transferencia.dto'
import { clearTransferenciaFeedback } from '../../store/transferencias.slice'
import { obtenerUsuarioActual } from '../../../../identidad/usuario/application/query/obtenerUsuarioActual'

export function useTransferencias() {
  const dispatch = useDispatch<AppDispatch>()
  const transferencias = useSelector((state: RootState) => state.transferencias)
  const usuario = useSelector((state: RootState) => state.usuario)

  return {
    ...transferencias,
    currentUser: usuario.currentUser,
    currentUserStatus: usuario.currentUserStatus,
    currentUserError: usuario.currentUserError,
    transferir: useCallback(
      (request: TransferenciaRequestDto) => dispatch(transferirInterno(request)),
      [dispatch],
    ),
    cargarUsuario: useCallback(() => dispatch(obtenerUsuarioActual()), [dispatch]),
    clearFeedback: useCallback(() => dispatch(clearTransferenciaFeedback()), [dispatch]),
  }
}
