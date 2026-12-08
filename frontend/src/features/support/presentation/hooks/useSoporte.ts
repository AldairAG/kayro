import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../store'
import { obtenerCategoriasSoporte } from '../../application/query/obtenerCategoriasSoporte'
import { obtenerDetalleTicket } from '../../application/query/obtenerDetalleTicket'
import { obtenerMisTickets } from '../../application/query/obtenerMisTickets'
import { agregarMensaje } from '../../application/usecase/agregarMensaje'
import { adjuntarArchivo, descargarAdjunto } from '../../application/usecase/adjuntarArchivo'
import { crearTicket } from '../../application/usecase/crearTicket'
import type {
  AgregarMensajeRequestDto,
  CrearTicketRequestDto,
} from '../../domain/support.dto'
import { clearSupportDownloadError, clearSupportFeedback, selectSupportTicket } from '../../store/support.slice'

export function useSoporte() {
  const dispatch = useDispatch<AppDispatch>()
  const support = useSelector((state: RootState) => state.soporte)
  const currentUserId = useSelector((state: RootState) => state.usuario.currentUser?.id ?? null)

  return {
    ...support,
    currentUserId,
    cargarCategorias: useCallback(
      () => dispatch(obtenerCategoriasSoporte()),
      [dispatch],
    ),
    cargarTickets: useCallback(() => dispatch(obtenerMisTickets()), [dispatch]),
    abrirTicket: useCallback(
      (ticketId: number) => dispatch(obtenerDetalleTicket(ticketId)),
      [dispatch],
    ),
    seleccionarTicket: useCallback(
      (ticketId: number | null) => dispatch(selectSupportTicket(ticketId)),
      [dispatch],
    ),
    crear: useCallback(
      (request: CrearTicketRequestDto) => dispatch(crearTicket(request)),
      [dispatch],
    ),
    responder: useCallback(
      (ticketId: number, request: AgregarMensajeRequestDto) =>
        dispatch(agregarMensaje({ ticketId, request })),
      [dispatch],
    ),
    adjuntar: useCallback(
      (messageId: number, file: File) => dispatch(adjuntarArchivo({ messageId, file })),
      [dispatch],
    ),
    descargar: useCallback(
      (fileUrl: string, fileName: string) =>
        dispatch(descargarAdjunto({ fileUrl, fileName })),
      [dispatch],
    ),
    limpiarErrorDescarga: useCallback(
      () => dispatch(clearSupportDownloadError()),
      [dispatch],
    ),
    limpiarFeedback: useCallback(() => dispatch(clearSupportFeedback()), [dispatch]),
  }
}
