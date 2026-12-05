import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../store'
import { obtenerSolicitudesCompraPaquete } from '../../application/query/obtenerSolicitudesCompraPaquete'
import { aprobarSolicitudCompraPaquete } from '../../application/usecase/aprobarSolicitudCompraPaquete'
import { rechazarSolicitudCompraPaquete } from '../../application/usecase/rechazarSolicitudCompraPaquete'
import { clearAccionError } from '../../store/adminSolicitudes.slice'

export function useAdminSolicitudesCompra() {
  const dispatch = useDispatch<AppDispatch>()
  const state = useSelector((rootState: RootState) => rootState.adminSolicitudes)

  return {
    solicitudes: state.data,
    totalElements: state.totalElements,
    totalPages: state.totalPages,
    status: state.status,
    error: state.error,
    accion: state.accion,
    accionError: state.accionError,
    cargar: useCallback(
      (pagina: number, tamanio: number) =>
        dispatch(obtenerSolicitudesCompraPaquete({ pagina, tamanio })),
      [dispatch],
    ),
    aprobar: useCallback((id: number) => dispatch(aprobarSolicitudCompraPaquete(id)), [dispatch]),
    rechazar: useCallback((id: number) => dispatch(rechazarSolicitudCompraPaquete(id)), [dispatch]),
    clearAccionError: useCallback(() => dispatch(clearAccionError()), [dispatch]),
  }
}
