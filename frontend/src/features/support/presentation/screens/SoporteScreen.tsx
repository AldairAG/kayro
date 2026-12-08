import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSoporte } from '../hooks/useSoporte'
import type { SupportMessage, SupportTicket } from '../../domain/support.types'
import type { TicketPriority } from '../../domain/support.dto'
import { agregarMensaje } from '../../application/usecase/agregarMensaje'
import { adjuntarArchivo, descargarAdjunto } from '../../application/usecase/adjuntarArchivo'

const ticketStatusLabels: Record<SupportTicket['status'], string> = {
  OPEN: 'Abierto',
  IN_PROGRESS: 'En progreso',
  WAITING_USER: 'Esperando tu respuesta',
  RESOLVED: 'Resuelto',
  CLOSED: 'Cerrado',
}

const priorityLabels: Record<TicketPriority, string> = {
  LOW: 'Baja',
  MEDIUM: 'Media',
  HIGH: 'Alta',
  URGENT: 'Urgente',
}

function formatDate(value: string | null): string {
  if (!value) return 'Fecha no disponible'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Fecha no disponible'
    : date.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })
}

function statusStyle(status: SupportTicket['status']): string {
  if (status === 'RESOLVED' || status === 'CLOSED') {
    return 'bg-[color-mix(in_srgb,var(--primario)_12%,var(--background))] text-(--secundario)'
  }
  if (status === 'WAITING_USER') {
    return 'bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] text-(--error)'
  }
  return 'bg-[color-mix(in_srgb,var(--quinario)_10%,var(--background))] text-(--quinario)'
}

function SoporteScreen() {
  const {
    categories,
    categoriesStatus,
    categoriesError,
    tickets,
    ticketsStatus,
    ticketsError,
    selectedTicketId,
    activeTicket,
    detailStatus,
    detailError,
    createStatus,
    createError,
    messageStatus,
    messageError,
    attachmentStatus,
    attachmentError,
    downloadError,
    currentUserId,
    cargarCategorias,
    cargarTickets,
    abrirTicket,
    seleccionarTicket,
    crear,
    responder,
    adjuntar,
    descargar,
    limpiarErrorDescarga,
    limpiarFeedback,
  } = useSoporte()
  const [subject, setSubject] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<TicketPriority>('MEDIUM')
  const [reply, setReply] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [downloadPendingId, setDownloadPendingId] = useState<number | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const ticket = activeTicket?.id === selectedTicketId ? activeTicket : null
  const canReply = ticket !== null && ticket.status !== 'RESOLVED' && ticket.status !== 'CLOSED'

  useEffect(() => {
    if (categoriesStatus === 'idle') void cargarCategorias()
  }, [cargarCategorias, categoriesStatus])

  useEffect(() => {
    if (ticketsStatus === 'idle') void cargarTickets()
  }, [cargarTickets, ticketsStatus])

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!categoryId || createStatus === 'loading') return

    const result = await crear({
      subject: subject.trim(),
      categoryId: Number(categoryId),
      description: description.trim(),
      priority,
    })

    if (result.meta.requestStatus === 'fulfilled') {
      setSubject('')
      setCategoryId('')
      setDescription('')
      setPriority('MEDIUM')
      void cargarTickets()
    }
  }

  const handleReply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!ticket || !reply.trim() || messageStatus === 'loading') return

    const result = await responder(ticket.id, { content: reply.trim() })
    if (!agregarMensaje.fulfilled.match(result)) return

    setReply('')
    const file = selectedFile
    if (file) {
      const attachmentResult = await adjuntar(result.payload.id, file)
      if (adjuntarArchivo.fulfilled.match(attachmentResult)) {
        setSelectedFile(null)
        if (fileInputRef.current) fileInputRef.current.value = ''
      }
    }
    await Promise.all([abrirTicket(ticket.id), cargarTickets()])
  }

  const handleDownload = async (message: SupportMessage, fileUrl: string, fileName: string) => {
    limpiarErrorDescarga()
    setDownloadPendingId(message.id)
    const result = await descargar(fileUrl, fileName)
    setDownloadPendingId(null)

    if (descargarAdjunto.fulfilled.match(result)) {
      const link = document.createElement('a')
      link.href = result.payload.objectUrl
      link.download = result.payload.fileName
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(result.payload.objectUrl), 1000)
    }
  }

  const handleSelectTicket = (ticketId: number) => {
    limpiarFeedback()
    setReply('')
    setSelectedFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    seleccionarTicket(ticketId)
    void abrirTicket(ticketId)
  }

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Centro de ayuda
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Soporte
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
            Crea una solicitud y consulta aquí las respuestas y actualizaciones de tu equipo de soporte.
          </p>
        </header>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-(--text-primary)">Nueva solicitud</h2>
                <p className="mt-1 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Describe el problema y selecciona el área que puede ayudarte.
                </p>
              </div>

              {categoriesStatus === 'loading' && (
                <p role="status" className="mb-4 text-sm text-(--text-primary)">
                  Cargando categorías…
                </p>
              )}
              {categoriesStatus === 'failed' && (
                <div role="alert" className="mb-4 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                  <p>{categoriesError || 'No se pudieron cargar las categorías.'}</p>
                  <button type="button" onClick={() => void cargarCategorias()} className="mt-2 font-semibold underline underline-offset-2">
                    Reintentar
                  </button>
                </div>
              )}

              <form className="space-y-4" onSubmit={(event) => void handleCreate(event)}>
                <div>
                  <label htmlFor="support-subject" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                    Asunto
                  </label>
                  <input
                    id="support-subject"
                    value={subject}
                    onChange={(event) => {
                      setSubject(event.target.value)
                      if (createStatus !== 'idle') limpiarFeedback()
                    }}
                    maxLength={200}
                    required
                    disabled={createStatus === 'loading'}
                    className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                  />
                </div>
                <div>
                  <label htmlFor="support-category" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                    Categoría
                  </label>
                  <select
                    id="support-category"
                    value={categoryId}
                    onChange={(event) => {
                      setCategoryId(event.target.value)
                      if (createStatus !== 'idle') limpiarFeedback()
                    }}
                    required
                    disabled={categoriesStatus !== 'succeeded' || createStatus === 'loading'}
                    className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                  >
                    <option value="" disabled>Selecciona una categoría</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="support-priority" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                    Prioridad
                  </label>
                  <select
                    id="support-priority"
                    value={priority}
                    onChange={(event) => setPriority(event.target.value as TicketPriority)}
                    disabled={createStatus === 'loading'}
                    className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                  >
                    {Object.entries(priorityLabels).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="support-description" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                    ¿En qué podemos ayudarte?
                  </label>
                  <textarea
                    id="support-description"
                    value={description}
                    onChange={(event) => {
                      setDescription(event.target.value)
                      if (createStatus !== 'idle') limpiarFeedback()
                    }}
                    maxLength={5000}
                    rows={5}
                    required
                    disabled={createStatus === 'loading'}
                    className="w-full resize-y rounded-xl border border-(--border)/50 bg-(--background) px-3 py-3 text-sm leading-6 text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                  />
                  <p className="mt-1 text-right text-xs text-[color-mix(in_srgb,var(--text-primary)_55%,var(--background))]">
                    {description.length}/5000
                  </p>
                </div>

                {createStatus === 'failed' && createError && (
                  <p role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                    {createError}
                  </p>
                )}
                {createStatus === 'succeeded' && (
                  <p role="status" className="rounded-xl bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))] p-3 text-sm font-semibold text-(--secundario)">
                    Ticket creado. Ya puedes consultar la conversación.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={!categories.length || categoriesStatus !== 'succeeded' || createStatus === 'loading'}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-(--quinario) px-4 py-3 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {createStatus === 'loading' ? 'Enviando solicitud…' : 'Crear ticket'}
                </button>
              </form>
            </section>

            <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-(--text-primary)">Mis solicitudes</h2>
                  <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                    {tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void cargarTickets()}
                  disabled={ticketsStatus === 'loading'}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-(--secundario) hover:bg-(--surface) disabled:opacity-50"
                >
                  Actualizar
                </button>
              </div>

              {ticketsStatus === 'loading' && (
                <p role="status" className="py-4 text-sm text-(--text-primary)">Cargando tus tickets…</p>
              )}
              {ticketsStatus === 'failed' && (
                <div role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                  <p>{ticketsError || 'No se pudieron cargar tus tickets.'}</p>
                  <button type="button" onClick={() => void cargarTickets()} className="mt-2 font-semibold underline underline-offset-2">
                    Reintentar
                  </button>
                </div>
              )}
              {ticketsStatus === 'succeeded' && tickets.length === 0 && (
                <p className="rounded-2xl bg-(--surface) p-4 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Aún no tienes solicitudes. Al crear un ticket aparecerá aquí.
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
                            {item.categoryName || 'Soporte'} · {formatDate(item.updatedAt)}
                          </span>
                        </span>
                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle(item.status)}`}>
                          {ticketStatusLabels[item.status]}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="min-h-[32rem] rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            {!selectedTicketId && (
              <div className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--surface) text-(--secundario)" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-7 w-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 8h8m-8 4h8" />
                  </svg>
                </span>
                <h2 className="text-lg font-semibold text-(--text-primary)">Tu conversación aparecerá aquí</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Selecciona una solicitud existente o crea un ticket para iniciar una conversación.
                </p>
              </div>
            )}

            {selectedTicketId && detailStatus === 'loading' && (
              <p role="status" className="py-12 text-center text-sm text-(--text-primary)">
                Cargando conversación…
              </p>
            )}
            {selectedTicketId && detailStatus === 'failed' && (
              <div role="alert" className="mx-auto mt-12 max-w-md rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-4 text-sm text-(--error)">
                <p>{detailError || 'No se pudo cargar el ticket.'}</p>
                <button type="button" onClick={() => void abrirTicket(selectedTicketId)} className="mt-2 font-semibold underline underline-offset-2">
                  Reintentar
                </button>
              </div>
            )}

            {ticket && (
              <div className="flex min-h-[28rem] flex-col">
                <header className="mb-5 border-b border-(--border)/35 pb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyle(ticket.status)}`}>
                      {ticketStatusLabels[ticket.status]}
                    </span>
                    <span className="rounded-full bg-(--surface) px-2.5 py-1 text-[11px] font-semibold text-(--text-primary)">
                      Prioridad {priorityLabels[ticket.priority]}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-(--text-primary)">{ticket.subject}</h2>
                  <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                    {ticket.categoryName || 'Soporte'} · Creado {formatDate(ticket.createdAt)}
                  </p>
                </header>

                <div className="flex-1 space-y-4 overflow-y-auto pb-5">
                  {(ticket.messages ?? []).map((message) => {
                    const isOwnMessage = currentUserId !== null && message.senderId === currentUserId
                    return (
                      <article key={message.id} className={`max-w-[92%] rounded-2xl p-4 ${
                        isOwnMessage
                          ? 'ml-auto bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))]'
                          : 'mr-auto bg-(--surface)'
                      }`}>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                          <p className="text-xs font-semibold text-(--secundario)">
                            {message.type === 'SYSTEM' ? 'Sistema' : isOwnMessage ? 'Tú' : 'Soporte'}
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
                                  onClick={() => void handleDownload(message, attachment.fileUrl, attachment.fileName)}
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
                  {downloadError && (
                    <p role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                      {downloadError}
                    </p>
                  )}
                </div>

                {canReply ? (
                  <form className="border-t border-(--border)/35 pt-5" onSubmit={(event) => void handleReply(event)}>
                    <label htmlFor="support-reply" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                      Escribe una respuesta
                    </label>
                    <textarea
                      id="support-reply"
                      value={reply}
                      onChange={(event) => {
                        setReply(event.target.value)
                        if (messageStatus !== 'idle') limpiarFeedback()
                      }}
                      maxLength={5000}
                      rows={3}
                      required
                      disabled={messageStatus === 'loading' || attachmentStatus === 'loading'}
                      className="w-full resize-y rounded-xl border border-(--border)/50 bg-(--background) px-3 py-3 text-sm leading-6 text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                    />
                    <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <label className="flex min-w-0 items-center gap-2 text-xs text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))]">
                        <span className="shrink-0 font-semibold">Adjuntar archivo</span>
                        <input
                          ref={fileInputRef}
                          type="file"
                          onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
                          disabled={messageStatus === 'loading' || attachmentStatus === 'loading'}
                          className="min-w-0 max-w-full text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-(--surface) file:px-3 file:py-2 file:font-semibold file:text-(--text-primary)"
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={!reply.trim() || messageStatus === 'loading' || attachmentStatus === 'loading'}
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-(--quinario) px-4 py-2 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
                      >
                        {messageStatus === 'loading'
                          ? 'Enviando…'
                          : attachmentStatus === 'loading'
                            ? 'Adjuntando…'
                            : 'Enviar respuesta'}
                      </button>
                    </div>
                    {selectedFile && (
                      <p className="mt-2 truncate text-xs text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                        Se adjuntará: {selectedFile.name}
                      </p>
                    )}
                    {messageError && (
                      <p role="alert" className="mt-3 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                        {messageError}
                      </p>
                    )}
                    {attachmentError && (
                      <p role="alert" className="mt-3 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                        El mensaje se envió, pero {attachmentError}
                      </p>
                    )}
                  </form>
                ) : (
                  <p className="border-t border-(--border)/35 pt-5 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                    Este ticket está {ticketStatusLabels[ticket.status].toLowerCase()} y ya no admite respuestas.
                  </p>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default SoporteScreen