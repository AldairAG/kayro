import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../../../store'
import { aprobarSolicitudRetiroAdmin } from '../../application/usecase/aprobarSolicitudRetiroAdmin'
import { rechazarSolicitudRetiroAdmin } from '../../application/usecase/rechazarSolicitudRetiroAdmin'
import { obtenerSolicitudesRetiroAdmin } from '../../application/query/obtenerSolicitudesRetiroAdmin'
import { clearAdminRetiroFeedback } from '../../store/adminRetiros.slice'

export function useAdminRetiros() {
  const dispatch = useDispatch<AppDispatch>()
  const state = useSelector((rootState: RootState) => rootState.adminRetiros)

  return {
    ...state,
    cargar: useCallback(
      (pagina: number, tamanio: number) =>
        dispatch(obtenerSolicitudesRetiroAdmin({ pagina, tamanio })),
      [dispatch],
    ),
    aprobar: useCallback(
      (solicitudId: number) => dispatch(aprobarSolicitudRetiroAdmin(solicitudId)),
      [dispatch],
    ),
    rechazar: useCallback(
      (solicitudId: number) => dispatch(rechazarSolicitudRetiroAdmin(solicitudId)),
      [dispatch],
    ),
    clearFeedback: useCallback(() => dispatch(clearAdminRetiroFeedback()), [dispatch]),
  }
}
