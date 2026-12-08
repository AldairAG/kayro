import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useSolicitudRetiro } from '../hooks/useSolicitudRetiro'

const comisionRetiro = 0.05

const formatAmount = (amount: number) =>
  new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount)

const formatDate = (value: string | null) => {
  if (!value) return 'Fecha no disponible'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Fecha no disponible'
    : date.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })
}

const walletName = (tipo: string | null) => {
  if (tipo === 'WALLET_DIVIDENDO') return 'Wallet de dividendo'
  if (tipo === 'WALLET_COMISION') return 'Wallet de comisión'
  return 'Wallet'
}

function RetiroScreen() {
  const {
    mias,
    miasStatus,
    miasError,
    ultimaSolicitud,
    status,
    error,
    wallets,
    currentUserStatus,
    currentUserError,
    crear,
    cargarMias,
    cargarUsuario,
    clearFeedback,
  } = useSolicitudRetiro()
  const [walletId, setWalletId] = useState('')
  const [monto, setMonto] = useState('')

  const walletsActivas = useMemo(() => wallets.filter((wallet) => wallet.activo !== false), [wallets])
  const walletSeleccionadaId = walletsActivas.some((wallet) => wallet.id === Number(walletId))
    ? walletId
    : String(walletsActivas[0]?.id ?? '')
  const walletSeleccionada = walletsActivas.find(
    (wallet) => wallet.id === Number(walletSeleccionadaId),
  )
  const saldoDisponible = walletSeleccionada?.saldo ?? 0
  const montoNumerico = Number(monto)
  const montoSolicitud = Number.isFinite(montoNumerico) ? Number(montoNumerico.toFixed(4)) : 0
  const comision = Number((montoSolicitud * comisionRetiro).toFixed(4))
  const montoNeto = Number((montoSolicitud - comision).toFixed(4))
  const excedeSaldo = Boolean(monto) && montoSolicitud > saldoDisponible
  const montoValido =
    Boolean(monto) &&
    Number.isFinite(montoNumerico) &&
    montoNumerico >= 0.01 &&
    montoNumerico <= saldoDisponible

  useEffect(() => {
    if (miasStatus === 'idle') void cargarMias()
  }, [cargarMias, miasStatus])

  useEffect(() => {
    if (currentUserStatus === 'idle') void cargarUsuario()
  }, [cargarUsuario, currentUserStatus])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!walletSeleccionada || !montoValido || status === 'loading') return

    const result = await crear({
      walletId: walletSeleccionada.id,
      monto: montoSolicitud,
    })

    if (result.meta.requestStatus === 'fulfilled') {
      setMonto('')
      void cargarUsuario()
    }
  }

  const handleMontoChange = (value: string) => {
    setMonto(value)
    if (status !== 'idle') clearFeedback()
  }

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Tus fondos
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Solicitar retiro
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
            Elige una wallet activa y el monto. La solicitud queda pendiente de revisión; el saldo
            se descuenta al enviarla.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-(--text-primary)">Nuevo retiro</h2>
              <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                La comisión de retiro es del 5%.
              </p>
            </div>

            {currentUserStatus === 'loading' && (
              <p role="status" className="mb-4 text-sm text-(--text-primary)">
                Cargando tus wallets…
              </p>
            )}
            {currentUserStatus === 'failed' && (
              <div role="alert" className="mb-4 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                <p>{currentUserError || 'No se pudieron cargar tus wallets.'}</p>
                <button
                  type="button"
                  onClick={() => void cargarUsuario()}
                  className="mt-2 font-semibold underline underline-offset-2"
                >
                  Reintentar
                </button>
              </div>
            )}

            {currentUserStatus === 'succeeded' && walletsActivas.length === 0 && (
              <p className="rounded-xl bg-(--surface) p-4 text-sm leading-6 text-(--text-primary)">
                No tienes wallets activas disponibles para solicitar un retiro.
              </p>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="retiro-wallet" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Wallet de retiro
                </label>
                <select
                  id="retiro-wallet"
                  value={walletSeleccionadaId}
                  onChange={(event) => {
                    setWalletId(event.target.value)
                    if (status !== 'idle') clearFeedback()
                  }}
                  disabled={!walletsActivas.length || currentUserStatus !== 'succeeded' || status === 'loading'}
                  required
                  className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                >
                  {walletsActivas.map((wallet) => (
                    <option key={wallet.id} value={wallet.id}>
                      {walletName(wallet.tipo)} · saldo {formatAmount(wallet.saldo ?? 0)}
                    </option>
                  ))}
                </select>
                {walletSeleccionada && (
                  <p className="mt-2 text-xs text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                    Disponible: {formatAmount(saldoDisponible)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="retiro-monto" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Monto a retirar
                </label>
                <input
                  id="retiro-monto"
                  type="number"
                  min="0.01"
                  step="0.0001"
                  inputMode="decimal"
                  value={monto}
                  onChange={(event) => handleMontoChange(event.target.value)}
                  disabled={!walletSeleccionada || status === 'loading'}
                  required
                  aria-describedby="retiro-monto-ayuda"
                  className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                  placeholder="0.00"
                />
                <p id="retiro-monto-ayuda" className="mt-2 text-xs text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Monto mínimo: 0.01. Puedes ingresar hasta 4 decimales.
                </p>
                {excedeSaldo && (
                  <p role="alert" className="mt-2 text-xs font-medium text-(--error)">
                    El monto supera el saldo disponible.
                  </p>
                )}
              </div>

              <div className="space-y-3 rounded-2xl bg-(--surface) p-4">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[color-mix(in_srgb,var(--text-primary)_68%,var(--background))]">Monto solicitado</span>
                  <span className="font-medium text-(--text-primary)">{formatAmount(montoSolicitud)}</span>
                </div>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[color-mix(in_srgb,var(--text-primary)_68%,var(--background))]">Comisión (5%)</span>
                  <span className="font-medium text-(--text-primary)">{formatAmount(comision)}</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-(--border)/35 pt-3 text-sm">
                  <span className="font-semibold text-(--text-primary)">Recibirás</span>
                  <span className="text-base font-bold text-(--secundario)">{formatAmount(montoNeto)}</span>
                </div>
              </div>

              {status === 'failed' && error && (
                <p role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                  {error}
                </p>
              )}
              {status === 'succeeded' && ultimaSolicitud && (
                <p role="status" className="rounded-xl bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))] p-3 text-sm leading-6 text-(--secundario)">
                  Solicitud #{ultimaSolicitud.id} enviada. Está pendiente de revisión y el saldo ya
                  fue descontado.
                </p>
              )}

              <button
                type="submit"
                disabled={!walletSeleccionada || !montoValido || status === 'loading'}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-(--quinario) px-4 py-3 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
              >
                {status === 'loading' && (
                  <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                )}
                {status === 'loading' ? 'Enviando solicitud…' : 'Solicitar retiro'}
              </button>
            </form>
          </section>

          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-(--text-primary)">Mis solicitudes</h2>
                <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Historial de tus retiros y su estado.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void cargarMias()}
                disabled={miasStatus === 'loading'}
                className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-(--secundario) transition hover:bg-(--surface) disabled:opacity-50"
              >
                {miasStatus === 'loading' ? 'Cargando…' : 'Actualizar'}
              </button>
            </div>

            {miasStatus === 'loading' && (
              <p role="status" className="py-8 text-center text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                Cargando solicitudes…
              </p>
            )}
            {miasStatus === 'failed' && (
              <div role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-4 text-sm text-(--error)">
                <p>{miasError || 'No se pudieron cargar tus solicitudes.'}</p>
                <button
                  type="button"
                  onClick={() => void cargarMias()}
                  className="mt-2 font-semibold underline underline-offset-2"
                >
                  Reintentar
                </button>
              </div>
            )}
            {miasStatus === 'succeeded' && mias.length === 0 && (
              <p className="rounded-xl bg-(--surface) p-5 text-center text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                Aún no has realizado solicitudes de retiro.
              </p>
            )}
            {miasStatus === 'succeeded' && mias.length > 0 && (
              <ul className="divide-y divide-(--border)/30">
                {mias.map((solicitud) => (
                  <li key={solicitud.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-(--text-primary)">
                          {walletName(solicitud.tipoWallet)}
                        </p>
                        <p className="mt-1 text-xs text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
                          {formatDate(solicitud.fechaSolicitud)} · Solicitud #{solicitud.id}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                          solicitud.estado === 'APROBADA'
                            ? 'bg-[color-mix(in_srgb,var(--primario)_12%,var(--background))] text-(--secundario)'
                            : solicitud.estado === 'RECHAZADA'
                              ? 'bg-[color-mix(in_srgb,var(--error)_10%,var(--background))] text-(--error)'
                              : 'bg-[color-mix(in_srgb,var(--premium)_18%,var(--background))] text-[color-mix(in_srgb,var(--text-primary)_75%,var(--background))]'
                        }`}
                      >
                        {solicitud.estado}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <p className="text-[color-mix(in_srgb,var(--text-primary)_56%,var(--background))]">Solicitado</p>
                        <p className="mt-1 font-semibold text-(--text-primary)">{formatAmount(solicitud.monto)}</p>
                      </div>
                      <div>
                        <p className="text-[color-mix(in_srgb,var(--text-primary)_56%,var(--background))]">Comisión</p>
                        <p className="mt-1 font-semibold text-(--text-primary)">{formatAmount(solicitud.comision)}</p>
                      </div>
                      <div>
                        <p className="text-[color-mix(in_srgb,var(--text-primary)_56%,var(--background))]">Neto</p>
                        <p className="mt-1 font-semibold text-(--secundario)">{formatAmount(solicitud.montoNeto)}</p>
                      </div>
                    </div>
                    {solicitud.descripcion && (
                      <p className="mt-3 text-xs leading-5 text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                        {solicitud.descripcion}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default RetiroScreen