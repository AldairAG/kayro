import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useTransferencias } from '../hooks/useTransferencias'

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

function TransferenciasScreen() {
  const {
    currentUser,
    currentUserStatus,
    currentUserError,
    status,
    error,
    ultimaTransferencia,
    cargarUsuario,
    transferir,
    clearFeedback,
  } = useTransferencias()
  const [username, setUsername] = useState('')
  const [walletId, setWalletId] = useState('')
  const [monto, setMonto] = useState('')

  const walletsActivas = useMemo(
    () => currentUser?.wallets.filter((wallet) => wallet.activo !== false) ?? [],
    [currentUser?.wallets],
  )
  const walletSeleccionadaId = walletsActivas.some((wallet) => wallet.id === Number(walletId))
    ? walletId
    : String(walletsActivas[0]?.id ?? '')
  const walletSeleccionada = walletsActivas.find(
    (wallet) => wallet.id === Number(walletSeleccionadaId),
  )
  const saldoDisponible = walletSeleccionada?.saldo ?? 0
  const montoNumerico = Number(monto)
  const montoTransferencia = Number.isFinite(montoNumerico)
    ? Number(montoNumerico.toFixed(4))
    : 0
  const usernameNormalizado = username.trim()
  const esPropioUsuario =
    Boolean(usernameNormalizado) &&
    usernameNormalizado.toLocaleLowerCase() === currentUser?.username.toLocaleLowerCase()
  const excedeSaldo = Boolean(monto) && montoTransferencia > saldoDisponible
  const montoValido =
    Boolean(monto) &&
    Number.isFinite(montoNumerico) &&
    montoNumerico >= 0.01 &&
    montoTransferencia <= saldoDisponible
  const formularioValido =
    Boolean(usernameNormalizado) && !esPropioUsuario && Boolean(walletSeleccionada) && montoValido

  useEffect(() => {
    if (currentUserStatus === 'idle') void cargarUsuario()
  }, [cargarUsuario, currentUserStatus])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formularioValido || !walletSeleccionada || status === 'loading') return

    const result = await transferir({
      username: usernameNormalizado,
      walletId: walletSeleccionada.id,
      monto: montoTransferencia,
    })

    if (result.meta.requestStatus === 'fulfilled') {
      setUsername('')
      setMonto('')
      void cargarUsuario()
    }
  }

  const clearFormFeedback = () => {
    if (status !== 'idle') clearFeedback()
  }

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Mover fondos
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Transferencia interna
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
            Envía fondos a otro usuario Kayro usando su nombre de usuario. La transferencia no
            tiene comisión; el destinatario recibirá el monto en su wallet de dividendo.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-(--text-primary)">Enviar transferencia</h2>
              <p className="mt-1 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                Revisa cuidadosamente el usuario y el monto antes de enviar.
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
              <p className="mb-4 rounded-xl bg-(--surface) p-4 text-sm leading-6 text-(--text-primary)">
                No tienes wallets activas disponibles para realizar una transferencia.
              </p>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="transferencia-username" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Usuario destinatario
                </label>
                <input
                  id="transferencia-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(event) => {
                    setUsername(event.target.value)
                    clearFormFeedback()
                  }}
                  required
                  disabled={currentUserStatus !== 'succeeded' || status === 'loading'}
                  aria-describedby="transferencia-username-ayuda"
                  className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                  placeholder="Nombre de usuario"
                />
                <p id="transferencia-username-ayuda" className="mt-2 text-xs leading-5 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Escribe el username exacto. No puedes transferir a tu propia cuenta.
                </p>
                {esPropioUsuario && (
                  <p role="alert" className="mt-2 text-xs font-medium text-(--error)">
                    No puedes transferir fondos a tu propio usuario.
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="transferencia-wallet" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Wallet de origen
                </label>
                <select
                  id="transferencia-wallet"
                  value={walletSeleccionadaId}
                  onChange={(event) => {
                    setWalletId(event.target.value)
                    clearFormFeedback()
                  }}
                  required
                  disabled={!walletsActivas.length || currentUserStatus !== 'succeeded' || status === 'loading'}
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
                    Saldo disponible: {formatAmount(saldoDisponible)}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="transferencia-monto" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Monto a transferir
                </label>
                <input
                  id="transferencia-monto"
                  type="number"
                  min="0.01"
                  step="0.0001"
                  inputMode="decimal"
                  value={monto}
                  onChange={(event) => {
                    setMonto(event.target.value)
                    clearFormFeedback()
                  }}
                  required
                  disabled={!walletSeleccionada || status === 'loading'}
                  aria-describedby="transferencia-monto-ayuda"
                  className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                  placeholder="0.00"
                />
                <p id="transferencia-monto-ayuda" className="mt-2 text-xs leading-5 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Monto mínimo: 0.01. Puedes ingresar hasta 4 decimales.
                </p>
                {excedeSaldo && (
                  <p role="alert" className="mt-2 text-xs font-medium text-(--error)">
                    El monto supera el saldo disponible de esta wallet.
                  </p>
                )}
              </div>

              <div className="rounded-2xl bg-(--surface) p-4">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-[color-mix(in_srgb,var(--text-primary)_68%,var(--background))]">Monto enviado</span>
                  <span className="font-semibold text-(--text-primary)">{formatAmount(montoTransferencia)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-4 border-t border-(--border)/35 pt-3 text-sm">
                  <span className="font-semibold text-(--text-primary)">Comisión</span>
                  <span className="font-semibold text-(--secundario)">Sin comisión</span>
                </div>
              </div>

              {status === 'failed' && error && (
                <p role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm leading-5 text-(--error)">
                  {error}
                </p>
              )}
              {status === 'succeeded' && ultimaTransferencia && (
                <p role="status" className="rounded-xl bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))] p-3 text-sm leading-6 text-(--secundario)">
                  Transferencia realizada correctamente a{' '}
                  <strong>{ultimaTransferencia.destinatarioUsername}</strong>.
                </p>
              )}

              <button
                type="submit"
                disabled={!formularioValido || currentUserStatus !== 'succeeded' || status === 'loading'}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-(--quinario) px-4 py-3 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
              >
                {status === 'loading' && (
                  <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                )}
                {status === 'loading' ? 'Enviando transferencia…' : 'Transferir'}
              </button>
            </form>
          </section>

          <section aria-label="Detalle de transferencia">
            {status === 'succeeded' && ultimaTransferencia ? (
              <article className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
                <div className="mb-6 flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--primario)_12%,var(--background))] text-(--secundario)">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold text-(--text-primary)">Transferencia completada</h2>
                    <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                      {formatDate(ultimaTransferencia.fecha)}
                    </p>
                  </div>
                </div>

                <p className="text-3xl font-semibold tracking-tight text-(--secundario)">
                  {formatAmount(ultimaTransferencia.monto)}
                </p>
                <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Enviado a {ultimaTransferencia.destinatarioUsername}
                </p>

                <dl className="mt-6 space-y-4 border-t border-(--border)/30 pt-5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">Wallet origen</dt>
                    <dd className="text-right font-medium text-(--text-primary)">
                      {walletName(ultimaTransferencia.tipoWalletOrigen)}
                      <span className="mt-1 block text-xs font-normal">
                        {formatAmount(ultimaTransferencia.saldoAnteriorOrigen)} → {formatAmount(ultimaTransferencia.saldoPosteriorOrigen)}
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">Wallet destino</dt>
                    <dd className="text-right font-medium text-(--text-primary)">
                      {walletName(ultimaTransferencia.tipoWalletDestino)}
                      <span className="mt-1 block text-xs font-normal">
                        {formatAmount(ultimaTransferencia.saldoAnteriorDestino)} → {formatAmount(ultimaTransferencia.saldoPosteriorDestino)}
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">Transacción de salida</dt>
                    <dd className="font-medium text-(--text-primary)">
                      {ultimaTransferencia.transaccionEgresoId ?? '—'}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">Transacción de entrada</dt>
                    <dd className="font-medium text-(--text-primary)">
                      {ultimaTransferencia.transaccionIngresoId ?? '—'}
                    </dd>
                  </div>
                </dl>
              </article>
            ) : (
              <div className="rounded-3xl border border-dashed border-(--border)/50 bg-(--background)/70 p-6 sm:p-7">
                <h2 className="text-base font-semibold text-(--text-primary)">Detalle de confirmación</h2>
                <p className="mt-2 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Al completar la transferencia verás aquí los saldos antes y después, el
                  destinatario y las referencias de las transacciones.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default TransferenciasScreen