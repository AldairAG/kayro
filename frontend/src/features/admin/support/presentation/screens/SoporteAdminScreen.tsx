import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { TicketStatus } from '../../../../support/domain/support.dto'
import type { SupportMessage, SupportTicket } from '../../../../support/domain/support.types'
import { agregarMensaje } from '../../../../support/application/usecase/agregarMensaje'
import {
  adjuntarArchivo,
  descargarAdjunto,
} from '../../../../support/application/usecase/adjuntarArchivo'
import { useSoporte } from '../../../../support/presentation/hooks/useSoporte'
import { cambiarEstadoTicketAdmin } from '../../application/usecase/cambiarEstadoTicketAdmin'
import { useSoporteAdmin } from '../hooks/useSoporteAdmin'

const TICKET_PAGE_SIZE = 10
const EMPTY_TICKETS: SupportTicket[] = []

const statusLabels: Record<TicketStatus, string> = {
  OPEN: 'Abierto',
  IN_PROGRESS: 'En progreso',
  WAITING_USER: 'Esperando al usuario',
  RESOLVED: 'Resuelto',
  CLOSED: 'Cerrado',
}

const priorityLabels: Record<SupportTicket['priority'], string> = {
  LOW: 'Baja',
  MEDIUM: 'Media',
  HIGH: 'Alta',
  URGENT: 'Urgente',
}

const allowedTransitions: Record<TicketStatus, TicketStatus[]> = {
  OPEN: ['IN_PROGRESS'],
  IN_PROGRESS: ['WAITING_USER', 'RESOLVED'],
  WAITING_USER: ['IN_PROGRESS', 'RESOLVED'],
  RESOLVED: ['CLOSED'],
  CLOSED: [],
}

type TicketComposer = {
  ticketId: number | null
  reply: string
  selectedFile: File | null
  pendingAttachment: { messageId: number; file: File } | null
}

type TicketStatusDraft = {
  ticketId: number | null
  currentStatus: TicketStatus | null
  value: TicketStatus | ''
}

function formatDate(value: string | null): string {
  if (!value) return 'Fecha no disponible'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Fecha no disponible'
    : date.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })
}

function statusStyle(status: TicketStatus): string {
  if (status === 'RESOLVED' || status === 'CLOSED') {
    return 'bg-[color-mix(in_srgb,var(--primario)_12%,var(--background))] text-(--secundario)'
  }
  if (status === 'WAITING_USER') {
    return 'bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] text-(--error)'
  }
  return 'bg-[color-mix(in_srgb,var(--quinario)_10%,var(--background))] text-(--quinario)'
}

function SoporteAdminScreen() {
  const admin = useSoporteAdmin()
  const soporte = useSoporte()
  const { data, query, status, cargarTickets } = admin
  const {
    selectedTicketId,
    activeTicket,
    abrirTicket,
    seleccionarTicket,
    responder,
    adjuntar,
    descargar,
    limpiarErrorDescarga,
    limpiarFeedback,
  } = soporte
  const [composer, setComposer] = useState<TicketComposer>({
    ticketId: null,
    reply: '',
    selectedFile: null,
    pendingAttachment: null,
  })
  const [statusDraft, setStatusDraft] = useState<TicketStatusDraft>({
    ticketId: null,
    currentStatus: null,
    value: '',
  })
  const [downloadPendingId, setDownloadPendingId] = useState<number | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const tickets = data?.content ?? EMPTY_TICKETS
  const ticket = activeTicket?.id === selectedTicketId ? activeTicket : null
  const composerForTicket = composer.ticketId === selectedTicketId
    ? composer
    : { ticketId: selectedTicketId, reply: '', selectedFile: null, pendingAttachment: null }
  const reply = composerForTicket.reply
  const selectedFile = composerForTicket.selectedFile
  const pendingAttachment = composerForTicket.pendingAttachment
  const nextStatus =
    ticket &&
    statusDraft.ticketId === ticket.id &&
    statusDraft.currentStatus === ticket.status
      ? statusDraft.value
      : ''
  const transitions = ticket ? allowedTransitions[ticket.status] : []
  const canReply = ticket !== null && ticket.status !== 'RESOLVED' && ticket.status !== 'CLOSED'
  const pageCount = Math.max(1, data?.totalPages ?? 0)

  useEffect(() => {
    if (status === 'idle') {
      void cargarTickets(query)
    }
  }, [cargarTickets, query, status])

  useEffect(() => {
    if (status !== 'succeeded') return
    const selectionIsInPage = tickets.some((item) => item.id === selectedTicketId)
    if (selectionIsInPage) return

    const firstTicket = tickets[0]
    seleccionarTicket(firstTicket?.id ?? null)
    if (firstTicket) void abrirTicket(firstTicket.id)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [
    abrirTicket,
    seleccionarTicket,
    selectedTicketId,
    status,
    tickets,
  ])

  const loadTickets = (query: typeof admin.query) => {
    void cargarTickets(query)
  }

  const handleSelectTicket = (ticketId: number) => {
    limpiarFeedback()
    setComposer({
      ticketId,
      reply: '',
      selectedFile: null,
      pendingAttachment: null,
    })
    setStatusDraft({ ticketId: null, currentStatus: null, value: '' })
    if (fileInputRef.current) fileInputRef.current.value = ''
    seleccionarTicket(ticketId)
    void abrirTicket(ticketId)
  }

  const handleChangeStatus = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!ticket || !nextStatus || !transitions.includes(nextStatus) || admin.accion) return

    const result = await admin.cambiarEstado({ ticketId: ticket.id, status: nextStatus })
    if (!cambiarEstadoTicketAdmin.fulfilled.match(result)) return

    await Promise.all([
      abrirTicket(ticket.id),
      cargarTickets(query),
    ])
  }

  const clearSelectedFile = () => {
    setComposer({
      ...composerForTicket,
      reply: '',
      selectedFile: null,
      pendingAttachment: null,
    })
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleRetryAttachment = async () => {
    if (!pendingAttachment || soporte.attachmentStatus === 'loading') return
    const result = await adjuntar(pendingAttachment.messageId, pendingAttachment.file)
    if (!adjuntarArchivo.fulfilled.match(result)) return

    clearSelectedFile()
    if (ticket) await Promise.all([
      abrirTicket(ticket.id),
      cargarTickets(query),
    ])
  }

  const handleReply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!ticket || !reply.trim() || pendingAttachment) return

    const result = await responder(ticket.id, { content: reply.trim() })
    if (!agregarMensaje.fulfilled.match(result)) return

    const file = selectedFile
    if (file) {
      const attachmentResult = await adjuntar(result.payload.id, file)
      if (adjuntarArchivo.fulfilled.match(attachmentResult)) {
        clearSelectedFile()
      } else {
        setComposer({
          ticketId: ticket.id,
          reply: '',
          selectedFile: file,
          pendingAttachment: { messageId: result.payload.id, file },
        })
      }
    } else {
      clearSelectedFile()
    }

    await Promise.all([
      abrirTicket(ticket.id),
      cargarTickets(query),
    ])
  }

  const handleDownload = async (
    message: SupportMessage,
    fileUrl: string,
    fileName: string,
  ) => {
    limpiarErrorDescarga()
    setDownloadPendingId(message.id)
    try {
      const result = await descargar(fileUrl, fileName)
      if (!descargarAdjunto.fulfilled.match(result)) return

      const link = document.createElement('a')
      link.href = result.payload.objectUrl
      link.download = result.payload.fileName
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(result.payload.objectUrl), 1000)
    } finally {
      setDownloadPendingId(null)
    }
  }

  const handleFilterChange = (status: TicketStatus | null) => {
    loadTickets({ ...query, status, pagina: 0, tamanio: TICKET_PAGE_SIZE })
  }

  const handlePageChange = (pagina: number) => {
    loadTickets({ ...query, pagina, tamanio: TICKET_PAGE_SIZE })
  }

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Administración
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Gestión de soporte
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
            Consulta las solicitudes, responde a los usuarios y actualiza cada ticket.
          </p>
        </header>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(19rem,0.8fr)_minmax(0,1.2fr)]">
          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-(--text-primary)">Bandeja de tickets</h2>
                <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  {admin.data?.totalElements ?? 0} solicitudes
                </p>
              </div>
              <button
                type="button"
                onClick={() => loadTickets(admin.query)}
                disabled={admin.status === 'loading'}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-(--secundario) hover:bg-(--surface) disabled:opacity-50"
              >
                Actualizar
              </button>
            </div>

            <label htmlFor="admin-support-status" className="mb-2 block text-sm font-semibold text-(--text-primary)">
              Filtrar por estado
            </label>
            <select
              id="admin-support-status"
              value={admin.query.status ?? ''}
              onChange={(event) =>
                handleFilterChange((event.target.value || null) as TicketStatus | null)
              }
              className="mb-5 min-h-11 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20"
            >
              <option value="">Todos los estados</option>
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>

            {admin.status === 'loading' && (
              <p role="status" className="mb-4 text-sm text-(--text-primary)">
                Cargando tickets…
              </p>
            )}
            {admin.status === 'failed' && (
              <div role="alert" className="mb-4 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                <p>{admin.error || 'No se pudieron cargar los tickets.'}</p>
                <button
                  type="button"
                  onClick={() => loadTickets(admin.query)}
                  className="mt-2 font-semibold underline underline-offset-2"
                >
                  Reintentar
                </button>
              </div>
            )}
            {admin.status === 'succeeded' && tickets.length === 0 && (
              <p className="rounded-2xl bg-(--surface) p-4 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                No hay tickets para este filtro.
              </p>
            )}

            <ul className="space-y-2">
              {tickets.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectTicket(item.id)}
                    aria-current={selectedTicketId === item.id ? 'true' : undefined}
                    className={`w-full rounded-2xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) ${
                      selectedTicketId === item.id
                        ? 'border-(--primario)/60 bg-[color-mix(in_srgb,var(--primario)_7%,var(--background))]'
                        : 'border-(--border)/35 hover:bg-(--surface)'
                    }`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-(--text-primary)">
                          {item.subject}
                        </span>
                        <span className="mt-1 block text-xs text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
                          Usuario #{item.userId} · {item.categoryName || 'Soporte'}
                        </span>
                        <span className="mt-1 block text-xs text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
                          {priorityLabels[item.priority]} · {formatDate(item.createdAt)}
                        </span>
                      </span>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle(item.status)}`}>
                        {statusLabels[item.status]}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-(--border)/35 pt-4">
              <button
                type="button"
                onClick={() => handlePageChange(admin.query.pagina - 1)}
                disabled={admin.query.pagina <= 0 || admin.status === 'loading'}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-(--secundario) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-45"
              >
                Anterior
              </button>
              <span className="text-xs text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                Página {admin.query.pagina + 1} de {pageCount}
              </span>
              <button
                type="button"
                onClick={() => handlePageChange(admin.query.pagina + 1)}
                disabled={admin.query.pagina + 1 >= pageCount || admin.status === 'loading'}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-(--secundario) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-45"
              >
                Siguiente
              </button>
            </div>
          </section>

          <section className="min-h-[32rem] rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            {!selectedTicketId && (
              <div className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                <h2 className="text-lg font-semibold text-(--text-primary)">Selecciona un ticket</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  El detalle y la conversación aparecerán aquí.
                </p>
              </div>
            )}

            {selectedTicketId && soporte.detailStatus === 'loading' && (
              <p role="status" className="py-12 text-center text-sm text-(--text-primary)">
                Cargando conversación…
              </p>
            )}
            {selectedTicketId && soporte.detailStatus === 'failed' && (
              <div role="alert" className="mx-auto mt-12 max-w-md rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-4 text-sm text-(--error)">
                <p>{soporte.detailError || 'No se pudo cargar el ticket.'}</p>
                <button
                  type="button"
                  onClick={() => void soporte.abrirTicket(selectedTicketId)}
                  className="mt-2 font-semibold underline underline-offset-2"
                >
                  Reintentar
                </button>
              </div>
            )}

            {ticket && (
              <div className="flex min-h-[28rem] flex-col">
                <header className="mb-5 border-b border-(--border)/35 pb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle(ticket.status)}`}>
                      {statusLabels[ticket.status]}
                    </span>
                    <span className="rounded-full bg-(--surface) px-2.5 py-1 text-[11px] font-semibold text-(--text-primary)">
                      Prioridad {priorityLabels[ticket.priority]}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-(--text-primary)">{ticket.subject}</h2>
                  <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                    Usuario #{ticket.userId} · {ticket.categoryName || 'Soporte'} · Creado {formatDate(ticket.createdAt)}
                  </p>

                  {transitions.length > 0 && (
                    <form
                      className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end"
                      onSubmit={(event) => void handleChangeStatus(event)}
                    >
                      <div className="min-w-0 flex-1">
                        <label htmlFor="admin-support-next-status" className="mb-1.5 block text-xs font-semibold text-(--text-primary)">
                          Cambiar estado
                        </label>
                        <select
                          id="admin-support-next-status"
                          value={nextStatus}
                          onChange={(event) => {
                            admin.limpiarErrorAccion()
                            setStatusDraft({
                              ticketId: ticket.id,
                              currentStatus: ticket.status,
                              value: event.target.value as TicketStatus | '',
                            })
                          }}
                          disabled={admin.accion !== null}
                          className="min-h-11 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                        >
                          <option value="">Selecciona un estado</option>
                          {transitions.map((status) => (
                            <option key={status} value={status}>{statusLabels[status]}</option>
                          ))}
                        </select>
                      </div>
                      <button
                        type="submit"
                        disabled={!nextStatus || admin.accion !== null}
                        className="inline-flex min-h-11 items-center justify-center rounded-xl bg-(--quinario) px-4 py-2 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) disabled:cursor-not-allowed disabled:opacity-55"
                      >
                        {admin.accion?.ticketId === ticket.id ? 'Actualizando…' : 'Actualizar estado'}
                      </button>
                    </form>
                  )}
                  {transitions.length === 0 && (
                    <p className="mt-3 text-xs text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                      Este ticket ya no admite cambios de estado.
                    </p>
                  )}
                  {admin.accionError && (
                    <p role="alert" className="mt-3 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                      {admin.accionError}
                    </p>
                  )}
                </header>

                <div className="flex-1 space-y-4 overflow-y-auto pb-5">
                  {[...(ticket.messages ?? [])]
                    .sort((left, right) => (left.createdAt ?? '').localeCompare(right.createdAt ?? ''))
                    .map((message) => {
                      const isUserMessage = message.senderId === ticket.userId
                      return (
                        <article
                          key={message.id}
                          className={`max-w-[92%] rounded-2xl p-4 ${
                            isUserMessage
                              ? 'mr-auto bg-(--surface)'
                              : 'ml-auto bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))]'
                          }`}
                        >
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                            <p className="text-xs font-semibold text-(--secundario)">
                              {message.type === 'SYSTEM'
                                ? 'Sistema'
                                : isUserMessage
                                  ? 'Usuario'
                                  : 'Equipo de soporte'}
                            </p>
                            <time className="text-[11px] text-[color-mix(in_srgb,var(--text-primary)_55%,var(--background))]">
                              {formatDate(message.createdAt)}
                            </time>
                          </div>
                          <p className="whitespace-pre-wrap break-words text-sm leading-6 text-(--text-primary)">
                            {message.content}
                          </p>
                          {message.attachments.length > 0 && (
                            <ul className="mt-3 space-y-2">
                              {message.attachments.map((attachment) => (
                                <li key={attachment.id}>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleDownload(message, attachment.fileUrl, attachment.fileName)
                                    }
                                    disabled={downloadPendingId === message.id}
                                    className="inline-flex max-w-full items-center gap-2 rounded-lg bg-(--background) px-3 py-2 text-left text-xs font-semibold text-(--secundario) hover:underline disabled:opacity-50"
                                  >
                                    <span aria-hidden="true">↓</span>
                                    <span className="truncate">{attachment.fileName}</span>
                                    {downloadPendingId === message.id && <span>Descargando…</span>}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </article>
                      )
                    })}
                  {(ticket.messages ?? []).length === 0 && (
                    <p className="rounded-xl bg-(--surface) p-4 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                      No hay mensajes en esta conversación.
                    </p>
                  )}
                  {soporte.downloadError && (
                    <p role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                      {soporte.downloadError}
                    </p>
                  )}
                </div>

                {canReply && (
                  <form
                    className="border-t border-(--border)/35 pt-5"
                    onSubmit={(event) => void handleReply(event)}
                  >
                    <label htmlFor="admin-support-reply" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                      Responder al usuario
                    </label>
                    <textarea
                      id="admin-support-reply"
                      value={reply}
                      onChange={(event) => {
                        setComposer({ ...composerForTicket, reply: event.target.value })
                        if (soporte.messageStatus !== 'idle') soporte.limpiarFeedback()
                      }}
                      maxLength={5000}
                      rows={3}
                      required
                      disabled={soporte.messageStatus === 'loading' || pendingAttachment !== null}
                      className="w-full resize-y rounded-xl border border-(--border)/50 bg-(--background) px-3 py-3 text-sm leading-6 text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                    />
                    <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <label className="flex min-w-0 items-center gap-2 text-xs text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))]">
                        <span className="shrink-0 font-semibold">Adjuntar archivo</span>
                        <input
                          ref={fileInputRef}
                          type="file"
                          onChange={(event) =>
                            setComposer({
                              ...composerForTicket,
                              selectedFile: event.target.files?.[0] ?? null,
                            })
                          }
                          disabled={soporte.messageStatus === 'loading' || pendingAttachment !== null}
                          className="min-w-0 max-w-full text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-(--surface) file:px-3 file:py-2 file:font-semibold file:text-(--text-primary)"
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={
                          !reply.trim() ||
                          soporte.messageStatus === 'loading' ||
                          soporte.attachmentStatus === 'loading' ||
                          pendingAttachment !== null
                        }
                        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-(--quinario) px-4 py-2 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) disabled:cursor-not-allowed disabled:opacity-55"
                      >
                        {soporte.messageStatus === 'loading' ? 'Enviando respuesta…' : 'Enviar respuesta'}
                      </button>
                    </div>
                    {soporte.messageError && (
                      <p role="alert" className="mt-3 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                        {soporte.messageError}
                      </p>
                    )}
                    {pendingAttachment && (
                      <div role="alert" className="mt-3 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                        <p>
                          La respuesta se envió, pero no se pudo adjuntar {pendingAttachment.file.name}.
                          Puedes reintentar el archivo o descartarlo; no es necesario volver a enviar la respuesta.
                        </p>
                        {soporte.attachmentError && <p className="mt-1">{soporte.attachmentError}</p>}
                        <div className="mt-2 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => void handleRetryAttachment()}
                            disabled={soporte.attachmentStatus === 'loading'}
                            className="font-semibold underline underline-offset-2 disabled:opacity-50"
                          >
                            {soporte.attachmentStatus === 'loading' ? 'Adjuntando…' : 'Reintentar archivo'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              clearSelectedFile()
                              soporte.limpiarFeedback()
                            }}
                            disabled={soporte.attachmentStatus === 'loading'}
                            className="font-semibold underline underline-offset-2 disabled:opacity-50"
                          >
                            Descartar archivo
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default SoporteAdminScreen
