import { useEffect, useState } from 'react'
import type { EstadoSolicitudRetiro, TipoWalletRetiro } from '../../../../../financiera/retiro/domain/solicitudRetiro.dto'
import { aprobarSolicitudRetiroAdmin } from '../../application/usecase/aprobarSolicitudRetiroAdmin'
import { rechazarSolicitudRetiroAdmin } from '../../application/usecase/rechazarSolicitudRetiroAdmin'
import { useAdminRetiros } from '../hooks/useAdminRetiros'

const pageSizes = [10, 25, 50, 100] as const
type PageSize = (typeof pageSizes)[number]

const statusLabels: Record<EstadoSolicitudRetiro, string> = {
  PENDIENTE: 'Pendiente',
  APROBADA: 'Aprobada',
  RECHAZADA: 'Rechazada',
}

const statusStyles: Record<EstadoSolicitudRetiro, string> = {
  PENDIENTE: 'bg-[color-mix(in_srgb,var(--premium)_16%,var(--background))] text-[color-mix(in_srgb,var(--text-primary)_82%,var(--background))]',
  APROBADA: 'bg-[color-mix(in_srgb,var(--primario)_12%,var(--background))] text-(--secundario)',
  RECHAZADA: 'bg-[color-mix(in_srgb,var(--error)_10%,var(--background))] text-(--error)',
}

const walletLabels: Record<TipoWalletRetiro, string> = {
  WALLET_DIVIDENDO: 'Wallet de dividendo',
  WALLET_COMISION: 'Wallet de comisión',
}

const summaryCards: {
  status: EstadoSolicitudRetiro | 'all'
  label: string
  tone: string
}[] = [
  { status: 'all', label: 'Solicitudes totales', tone: 'text-(--text-primary)' },
  { status: 'PENDIENTE', label: 'Pendientes (página)', tone: 'text-[color-mix(in_srgb,var(--text-primary)_82%,var(--background))]' },
  { status: 'APROBADA', label: 'Aprobadas (página)', tone: 'text-(--secundario)' },
  { status: 'RECHAZADA', label: 'Rechazadas (página)', tone: 'text-(--error)' },
]

function formatAmount(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount)
}

function formatDate(value: string | null): string {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date)
}

function RetiroAdminScreen() {
  const {
    data,
    status,
    error,
    accion,
    accionError,
    successMessage,
    cargar,
    aprobar,
    rechazar,
    clearFeedback,
  } = useAdminRetiros()
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize, setPageSize] = useState<PageSize>(10)

  const solicitudes = data?.content ?? []
  const totalPages = Math.max(1, data?.totalPages ?? 0)
  const visiblePage = Math.min(currentPage, totalPages - 1)
  const loadStatus = status === 'failed' ? 'error' : status === 'succeeded' ? 'success' : 'loading'
  const firstItem = solicitudes.length === 0 ? 0 : visiblePage * (data?.size ?? pageSize) + 1
  const lastItem = visiblePage * (data?.size ?? pageSize) + solicitudes.length

  useEffect(() => {
    void cargar(currentPage, pageSize)
  }, [cargar, currentPage, pageSize])

  async function refreshRequests() {
    if (loadStatus === 'loading' || accion) return
    await cargar(currentPage, pageSize)
  }

  async function updateStatus(solicitudId: number, nextStatus: 'aprobar' | 'rechazar') {
    if (accion) return

    const result = await (nextStatus === 'aprobar'
      ? aprobar(solicitudId)
      : rechazar(solicitudId))
    const actionSucceeded =
      nextStatus === 'aprobar'
        ? aprobarSolicitudRetiroAdmin.fulfilled.match(result)
        : rechazarSolicitudRetiroAdmin.fulfilled.match(result)

    if (actionSucceeded) {
      await cargar(currentPage, pageSize)
    }
  }

  function getSummaryCount(summaryStatus: EstadoSolicitudRetiro | 'all'): number {
    if (summaryStatus === 'all') return data?.totalElements ?? 0
    return solicitudes.filter((solicitud) => solicitud.estado === summaryStatus).length
  }

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
              Administración
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
              Solicitudes de retiro
            </h1>
            <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
              Revisa las solicitudes pendientes y consulta las decisiones ya procesadas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void refreshRequests()}
            disabled={loadStatus === 'loading' || Boolean(accion)}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-(--quinario) px-4 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loadStatus === 'loading' ? (
              <>
                <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                Cargando…
              </>
            ) : (
              'Actualizar lista'
            )}
          </button>
        </header>

        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[color-mix(in_srgb,var(--info)_20%,var(--background))] bg-[color-mix(in_srgb,var(--info)_6%,var(--background))] p-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-(--background) text-(--info)" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5m0-8h.01" />
            </svg>
          </span>
          <p className="text-sm leading-6 text-(--text-primary)">
            Las solicitudes pendientes aparecen primero. Aprobar registra el retiro en el historial;
            rechazar devuelve el monto solicitado a la wallet del usuario.
          </p>
        </div>

        {accionError && (
          <div className="mb-6 flex items-start justify-between gap-4 rounded-2xl border border-[color-mix(in_srgb,var(--error)_20%,var(--background))] bg-[color-mix(in_srgb,var(--error)_7%,var(--background))] px-4 py-3">
            <p role="alert" className="text-sm leading-6 text-(--error)">{accionError}</p>
            <button
              type="button"
              onClick={clearFeedback}
              aria-label="Cerrar error de acción"
              className="rounded-lg px-2 py-1 text-sm font-semibold text-(--error) hover:bg-(--error)/10 focus-visible:outline-2 focus-visible:outline-(--error)"
            >
              Cerrar
            </button>
          </div>
        )}
        {successMessage && (
          <div className="mb-6 flex items-start justify-between gap-4 rounded-2xl border border-[color-mix(in_srgb,var(--primario)_20%,var(--background))] bg-[color-mix(in_srgb,var(--primario)_8%,var(--background))] px-4 py-3">
            <p role="status" className="text-sm leading-6 text-(--secundario)">{successMessage}</p>
            <button
              type="button"
              onClick={clearFeedback}
              aria-label="Cerrar confirmación"
              className="rounded-lg px-2 py-1 text-sm font-semibold text-(--secundario) hover:bg-(--primario)/10 focus-visible:outline-2 focus-visible:outline-(--primario)"
            >
              Cerrar
            </button>
          </div>
        )}

        <section aria-label="Resumen de retiros" className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {summaryCards.map((card) => (
            <article
              key={card.status}
              className="rounded-2xl border border-[color-mix(in_srgb,var(--border)_25%,var(--background))] bg-(--background) p-4 shadow-[0_12px_30px_-24px_color-mix(in_srgb,var(--quinario)_35%,transparent)] sm:p-5"
            >
              <p className="text-xs font-medium leading-5 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                {card.label}
              </p>
              <p className={`mt-2 text-2xl font-semibold tabular-nums ${card.tone}`}>
                {loadStatus === 'loading' && !data ? '—' : getSummaryCount(card.status)}
              </p>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-3xl border border-[color-mix(in_srgb,var(--border)_25%,var(--background))] bg-(--background) shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)]">
          <div className="flex flex-col gap-4 border-b border-[color-mix(in_srgb,var(--border)_20%,var(--background))] px-5 py-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-(--secundario)">
                Cola de retiros
              </p>
              <h2 className="text-lg font-semibold tracking-tight text-(--text-primary)">
                Solicitudes de usuarios
              </h2>
              {loadStatus === 'success' && (
                <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
                  {data?.totalElements ?? 0} solicitudes en total
                </p>
              )}
            </div>
            <label className="flex items-center gap-2 text-xs text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))]">
              Solicitudes por página
              <select
                value={pageSize}
                onChange={(event) => {
                  setPageSize(Number(event.target.value) as PageSize)
                  setCurrentPage(0)
                }}
                disabled={Boolean(accion)}
                className="h-10 rounded-xl border border-[color-mix(in_srgb,var(--border)_35%,var(--background))] bg-(--background) px-2 text-sm text-(--text-primary) focus-visible:outline-2 focus-visible:outline-(--primario) disabled:opacity-50"
              >
                {pageSizes.map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
            </label>
          </div>

          {loadStatus === 'loading' && (
            <div role="status" className="flex flex-col items-center justify-center gap-3 px-5 py-14">
              <span aria-hidden="true" className="h-8 w-8 animate-spin rounded-full border-2 border-[color-mix(in_srgb,var(--primario)_18%,var(--background))] border-t-(--primario)" />
              <p className="text-sm text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                Cargando solicitudes…
              </p>
            </div>
          )}

          {loadStatus === 'error' && (
            <div className="m-5 rounded-2xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] px-5 py-8 text-center sm:m-6">
              <p role="alert" className="text-sm text-(--error)">
                {error || 'No se pudieron cargar las solicitudes de retiro.'}
              </p>
              <button
                type="button"
                onClick={() => void refreshRequests()}
                className="mt-4 rounded-xl bg-(--quinario) px-4 py-2.5 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario)"
              >
                Reintentar
              </button>
            </div>
          )}

          {loadStatus === 'success' && solicitudes.length === 0 && (
            <div className="m-5 rounded-2xl border border-dashed border-[color-mix(in_srgb,var(--border)_45%,var(--background))] bg-(--surface) px-5 py-12 text-center sm:m-6">
              <h3 className="text-sm font-semibold text-(--text-primary)">No hay solicitudes de retiro.</h3>
              <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                Cuando haya nuevas solicitudes aparecerán aquí.
              </p>
            </div>
          )}

          {loadStatus === 'success' && solicitudes.length > 0 && (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
                  <thead className="bg-(--surface) text-[10px] uppercase tracking-[0.12em] text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                    <tr>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Solicitud</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Usuario</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Wallet</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Monto</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Comisión</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Neto</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Fecha</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Estado</th>
                      <th scope="col" className="px-5 py-3.5 text-right font-semibold">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[color-mix(in_srgb,var(--border)_20%,var(--background))]">
                    {solicitudes.map((solicitud) => (
                      <tr
                        key={solicitud.id}
                        className="text-[color-mix(in_srgb,var(--text-primary)_78%,var(--background))] transition-colors hover:bg-(--surface)"
                      >
                        <td className="whitespace-nowrap px-5 py-4">
                          <p className="font-mono text-xs font-semibold text-(--text-primary)">
                            #{solicitud.id}
                          </p>
                          {solicitud.descripcion && (
                            <p className="mt-1 max-w-44 truncate text-xs text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]" title={solicitud.descripcion}>
                              {solicitud.descripcion}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-medium text-(--text-primary)">
                            {solicitud.username || 'Usuario'}
                          </p>
                          {solicitud.usuarioId !== null && (
                            <p className="mt-1 text-xs text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
                              ID {solicitud.usuarioId}
                            </p>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-(--text-primary)">
                          {solicitud.tipoWallet
                            ? walletLabels[solicitud.tipoWallet]
                            : `Wallet #${solicitud.walletId}`}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-(--text-primary)">
                          {formatAmount(solicitud.monto)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          {formatAmount(solicitud.comision)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-(--secundario)">
                          {formatAmount(solicitud.montoNeto)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-xs">
                          {formatDate(solicitud.fechaSolicitud)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[solicitud.estado]}`}>
                            {statusLabels[solicitud.estado]}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          {solicitud.estado === 'PENDIENTE' ? (
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => void updateStatus(solicitud.id, 'rechazar')}
                                disabled={Boolean(accion)}
                                className="inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[color-mix(in_srgb,var(--error)_35%,var(--background))] px-3 text-xs font-semibold text-(--error) transition hover:bg-[color-mix(in_srgb,var(--error)_6%,var(--background))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--error) disabled:cursor-not-allowed disabled:opacity-55"
                              >
                                {accion?.id === solicitud.id && accion.accion === 'rechazar' && (
                                  <span aria-hidden="true" className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-(--error)/30 border-t-(--error)" />
                                )}
                                Rechazar
                              </button>
                              <button
                                type="button"
                                onClick={() => void updateStatus(solicitud.id, 'aprobar')}
                                disabled={Boolean(accion)}
                                className="inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-(--quinario) px-3 text-xs font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
                              >
                                {accion?.id === solicitud.id && accion.accion === 'aprobar' && (
                                  <span aria-hidden="true" className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                                )}
                                Aprobar
                              </button>
                            </div>
                          ) : (
                            <p className="whitespace-nowrap text-right text-xs text-[color-mix(in_srgb,var(--text-primary)_55%,var(--background))]">
                              Sin acciones
                            </p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <nav
                aria-label="Paginación de solicitudes de retiro"
                className="flex flex-col gap-4 border-t border-[color-mix(in_srgb,var(--border)_20%,var(--background))] px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between"
              >
                <p className="text-xs text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                  Mostrando {firstItem}–{lastItem} de {data?.totalElements ?? 0}
                </p>
                <div className="flex items-center justify-center gap-2 lg:justify-end">
                  <button
                    type="button"
                    aria-label="Ir a la página anterior"
                    onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
                    disabled={visiblePage === 0 || Boolean(accion)}
                    className="h-9 rounded-lg border border-(--border)/35 px-3 text-xs font-semibold text-(--text-primary) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Anterior
                  </button>
                  <span className="px-2 text-xs text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))]">
                    Página {visiblePage + 1} de {totalPages}
                  </span>
                  <button
                    type="button"
                    aria-label="Ir a la página siguiente"
                    onClick={() => setCurrentPage((page) => Math.min(totalPages - 1, page + 1))}
                    disabled={visiblePage + 1 >= totalPages || Boolean(accion)}
                    className="h-9 rounded-lg border border-(--border)/35 px-3 text-xs font-semibold text-(--text-primary) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Siguiente
                  </button>
                </div>
              </nav>
            </>
          )}
        </section>
      </div>
    </main>
  )
}

export default RetiroAdminScreen
