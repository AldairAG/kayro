import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../../store'
import { obtenerMisSolicitudesRetiro } from '../../application/query/obtenerMisSolicitudesRetiro'
import { crearSolicitudRetiro } from '../../application/usecase/crearSolicitudRetiro'
import type { CrearSolicitudRetiroDto } from '../../domain/solicitudRetiro.dto'
import { clearRetiroFeedback } from '../../store/retiro.slice'
import { obtenerUsuarioActual } from '../../../../identidad/usuario/application/query/obtenerUsuarioActual'

export function useSolicitudRetiro() {
  const dispatch = useDispatch<AppDispatch>()
  const retiro = useSelector((state: RootState) => state.retiro)
  const usuario = useSelector((state: RootState) => state.usuario)

  return {
    ...retiro,
    wallets: usuario.currentUser?.wallets ?? [],
    currentUserStatus: usuario.currentUserStatus,
    currentUserError: usuario.currentUserError,
    crear: useCallback(
      (request: CrearSolicitudRetiroDto) => dispatch(crearSolicitudRetiro(request)),
      [dispatch],
    ),
    cargarMias: useCallback(() => dispatch(obtenerMisSolicitudesRetiro()), [dispatch]),
    cargarUsuario: useCallback(() => dispatch(obtenerUsuarioActual()), [dispatch]),
    clearFeedback: useCallback(() => dispatch(clearRetiroFeedback()), [dispatch]),
  }
}
