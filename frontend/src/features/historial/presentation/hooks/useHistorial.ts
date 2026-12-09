import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../store'
import { obtenerHistorialTransacciones } from '../../application/query/obtenerHistorialTransacciones'
import type { HistorialQueryDto } from '../../domain/historial.dto'

export function useHistorial() {
  const dispatch = useDispatch<AppDispatch>()
  const historial = useSelector((state: RootState) => state.historial)
  const isAuthenticated = useSelector((state: RootState) => Boolean(state.auth.token))

  return {
    ...historial,
    isAuthenticated,
    cargar: useCallback(
      (query: HistorialQueryDto) => dispatch(obtenerHistorialTransacciones(query)),
      [dispatch],
    ),
  }
}
