import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../../store'
import { obtenerMisSolicitudes } from '../../application/query/obtenerMisSolicitudes'
import { crearSolicitudCompraPaquete } from '../../application/usecase/crearSolicitudCompraPaquete'
import type { TipoPaquete } from '../../domain/solicitudCompraPaquete.dto'
import { clearSolicitudFeedback } from '../../store/paquetes.slice'

export function useSolicitudCompraPaquete() {
  const dispatch = useDispatch<AppDispatch>()
  const { mias, miasStatus, miasError, ultimaSolicitud, status, error } = useSelector(
    (state: RootState) => state.paquetes,
  )

  return {
    mias,
    miasStatus,
    miasError,
    ultimaSolicitud,
    status,
    error,
    crear: useCallback(
      (tipoPaquete: TipoPaquete) => dispatch(crearSolicitudCompraPaquete({ tipoPaquete })),
      [dispatch],
    ),
    cargarMias: useCallback(() => dispatch(obtenerMisSolicitudes()), [dispatch]),
    clearFeedback: useCallback(() => dispatch(clearSolicitudFeedback()), [dispatch]),
  }
}
