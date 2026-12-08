import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../../store'
import { cambiarEstadoTicketAdmin } from '../../application/usecase/cambiarEstadoTicketAdmin'
import { obtenerTicketsAdmin } from '../../application/query/obtenerTicketsAdmin'
import type {
  AdminTicketPageQuery,
  CambiarEstadoTicketArgs,
} from '../../domain/soporteAdmin.types'
import { clearAdminSupportActionError } from '../../store/adminSoporte.slice'

export function useSoporteAdmin() {
  const dispatch = useDispatch<AppDispatch>()
  const adminSoporte = useSelector((state: RootState) => state.adminSoporte)

  return {
    ...adminSoporte,
    cargarTickets: useCallback(
      (query: AdminTicketPageQuery) => dispatch(obtenerTicketsAdmin(query)),
      [dispatch],
    ),
    cambiarEstado: useCallback(
      (args: CambiarEstadoTicketArgs) => dispatch(cambiarEstadoTicketAdmin(args)),
      [dispatch],
    ),
    limpiarErrorAccion: useCallback(
      () => dispatch(clearAdminSupportActionError()),
      [dispatch],
    ),
  }
}
