import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { participationPacks } from '../../../paquetes/domain/packs'
import { useFacturas } from '../hooks/useFacturas'

const formatAmount = (amount: number) =>
  new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)

const formatDate = (value: string | null) => {
  if (!value) return 'Fecha no disponible'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Fecha no disponible'
    : date.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })
}

function FacturaScreen() {
  const {
    mias,
    miasStatus,
    miasError,
    crearStatus,
    crearError,
    ultimaFactura,
    pagarStatus,
    pagarError,
    facturaPagada,
    wallets,
    currentUserStatus,
    currentUserError,
    cargarMias,
    cargarUsuario,
    crear,
    pagar,
    clearCrearFeedback,
    clearPagarFeedback,
  } = useFacturas()
  const [tipoPaquete, setTipoPaquete] = useState('')
  const [codigo, setCodigo] = useState('')
  const [walletId, setWalletId] = useState('')
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')

  const paquetesDisponibles = participationPacks.filter((pack) => pack.available)
  const walletsActivas = useMemo(() => wallets.filter((wallet) => wallet.activo !== false), [wallets])
  const walletSeleccionadaId = walletsActivas.some((wallet) => wallet.id === Number(walletId))
    ? walletId
    : String(walletsActivas[0]?.id ?? '')
  const paqueteSeleccionado = paquetesDisponibles.find((pack) => pack.tipoPaquete === tipoPaquete)
  const totalFactura = paqueteSeleccionado ? Number((paqueteSeleccionado.price * 1.05).toFixed(2)) : 0

  useEffect(() => {
    if (miasStatus === 'idle') void cargarMias()
  }, [cargarMias, miasStatus])

  useEffect(() => {
    if (currentUserStatus === 'idle') void cargarUsuario()
  }, [cargarUsuario, currentUserStatus])

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!paqueteSeleccionado || crearStatus === 'loading') return
    setCopied(false)
    setCopyError('')
    await crear(paqueteSeleccionado.tipoPaquete)
  }

  const handlePay = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const cleanCode = codigo.trim()
    if (!cleanCode || !walletSeleccionadaId || pagarStatus === 'loading') return

    const result = await pagar(cleanCode, Number(walletSeleccionadaId))
    if (result.meta.requestStatus === 'fulfilled') {
      setCodigo('')
      setCopied(false)
      void cargarUsuario()
    }
  }

  const copyCode = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setCopyError('')
    } catch {
      setCopied(false)
      setCopyError('No se pudo copiar. Selecciona el código y cópialo manualmente.')
    }
  }

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Pagos entre usuarios
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Facturas
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
            Crea una factura para compartir con otro usuario o paga una factura con su código.
            La factura incluye la comisión indicada por el sistema.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-(--text-primary)">Crear factura</h2>
              <p className="mt-1 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                Elige el paquete para generar una factura pendiente y compartir su código.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleCreate}>
              <div>
                <label htmlFor="factura-paquete" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Paquete
                </label>
                <select
                  id="factura-paquete"
                  value={tipoPaquete}
                  onChange={(event) => {
                    setTipoPaquete(event.target.value)
                    if (crearStatus !== 'idle') clearCrearFeedback()
                  }}
                  required
                  disabled={crearStatus === 'loading'}
                  className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                >
                  <option value="" disabled>Selecciona un paquete</option>
                  {paquetesDisponibles.map((pack) => (
                    <option key={pack.id} value={pack.tipoPaquete}>
                      {pack.name} · {formatAmount(pack.price)}
                    </option>
                  ))}
                </select>
              </div>

              {paqueteSeleccionado && (
                <div className="space-y-3 rounded-2xl bg-(--surface) p-4">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-[color-mix(in_srgb,var(--text-primary)_68%,var(--background))]">Precio del paquete</span>
                    <span className="font-medium text-(--text-primary)">{formatAmount(paqueteSeleccionado.price)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-[color-mix(in_srgb,var(--text-primary)_68%,var(--background))]">Comisión (5%)</span>
                    <span className="font-medium text-(--text-primary)">{formatAmount(paqueteSeleccionado.price * 0.05)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-(--border)/35 pt-3 text-sm">
                    <span className="font-semibold text-(--text-primary)">Total de la factura</span>
                    <span className="text-base font-bold text-(--secundario)">{formatAmount(totalFactura)}</span>
                  </div>
                </div>
              )}

              {crearStatus === 'failed' && crearError && (
                <p role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                  {crearError}
                </p>
              )}
              {crearStatus === 'succeeded' && ultimaFactura && (
                <div role="status" className="rounded-2xl bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))] p-4">
                  <p className="text-sm font-semibold text-(--secundario)">
                    Factura #{ultimaFactura.id} creada y pendiente de pago.
                  </p>
                  <p className="mt-3 text-xs text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))]">
                    Comparte este código con la persona que pagará la factura:
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <code className="min-w-0 flex-1 break-all rounded-lg bg-(--background) px-3 py-2 text-sm font-bold tracking-wide text-(--text-primary)">
                      {ultimaFactura.codigo}
                    </code>
                    <button
                      type="button"
                      onClick={() => void copyCode(ultimaFactura.codigo)}
                      className="shrink-0 rounded-lg bg-(--quinario) px-3 py-2 text-xs font-semibold text-(--background) hover:bg-(--secundario)"
                    >
                      {copied ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                  {copyError && <p role="alert" className="mt-2 text-xs text-(--error)">{copyError}</p>}
                </div>
              )}

              <button
                type="submit"
                disabled={!paqueteSeleccionado || crearStatus === 'loading'}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-(--quinario) px-4 py-3 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
              >
                {crearStatus === 'loading' && (
                  <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                )}
                {crearStatus === 'loading' ? 'Creando factura…' : 'Crear factura'}
              </button>
            </form>
          </section>

          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-(--text-primary)">Pagar factura</h2>
              <p className="mt-1 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                Ingresa el código que recibiste y selecciona una wallet activa. No puedes pagar
                una factura propia.
              </p>
            </div>

            {currentUserStatus === 'loading' && (
              <p role="status" className="mb-4 text-sm text-(--text-primary)">Cargando tus wallets…</p>
            )}
            {currentUserStatus === 'failed' && (
              <div role="alert" className="mb-4 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                <p>{currentUserError || 'No se pudieron cargar tus wallets.'}</p>
                <button type="button" onClick={() => void cargarUsuario()} className="mt-2 font-semibold underline underline-offset-2">
                  Reintentar
                </button>
              </div>
            )}
            {currentUserStatus === 'succeeded' && walletsActivas.length === 0 && (
              <p className="mb-4 rounded-xl bg-(--surface) p-4 text-sm leading-6 text-(--text-primary)">
                No tienes wallets activas para pagar facturas.
              </p>
            )}

            <form className="space-y-5" onSubmit={handlePay}>
              <div>
                <label htmlFor="factura-codigo" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Código de factura
                </label>
                <input
                  id="factura-codigo"
                  value={codigo}
                  onChange={(event) => {
                    setCodigo(event.target.value)
                    if (pagarStatus !== 'idle') clearPagarFeedback()
                  }}
                  autoComplete="off"
                  required
                  disabled={pagarStatus === 'loading'}
                  placeholder="Pega el código recibido"
                  className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                />
              </div>
              <div>
                <label htmlFor="factura-wallet" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                  Pagar desde
                </label>
                <select
                  id="factura-wallet"
                  value={walletSeleccionadaId}
                  onChange={(event) => {
                    setWalletId(event.target.value)
                    if (pagarStatus !== 'idle') clearPagarFeedback()
                  }}
                  required
                  disabled={!walletsActivas.length || currentUserStatus !== 'succeeded' || pagarStatus === 'loading'}
                  className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20 disabled:bg-(--surface)"
                >
                  {walletsActivas.map((wallet) => (
                    <option key={wallet.id} value={wallet.id}>
                      {wallet.tipo === 'WALLET_DIVIDENDO' ? 'Wallet de dividendo' : 'Wallet de comisión'}
                      {' · saldo '}{formatAmount(wallet.saldo ?? 0)}
                    </option>
                  ))}
                </select>
              </div>

              {pagarStatus === 'failed' && pagarError && (
                <p role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
                  {pagarError}
                </p>
              )}
              {pagarStatus === 'succeeded' && facturaPagada && (
                <p role="status" className="rounded-xl bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))] p-3 text-sm leading-6 text-(--secundario)">
                  Factura {facturaPagada.codigo} pagada. El paquete fue activado para{' '}
                  {facturaPagada.beneficiarioUsername || 'el beneficiario'}.
                </p>
              )}

              <button
                type="submit"
                disabled={!codigo.trim() || !walletSeleccionadaId || currentUserStatus !== 'succeeded' || pagarStatus === 'loading'}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-(--quinario) px-4 py-3 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
              >
                {pagarStatus === 'loading' && (
                  <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                )}
                {pagarStatus === 'loading' ? 'Procesando pago…' : 'Pagar factura'}
              </button>
            </form>
          </section>

          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:col-span-2 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-(--text-primary)">Facturas que creaste</h2>
                <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Comparte el código de una factura pendiente para que otro usuario la pague.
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
                Cargando facturas…
              </p>
            )}
            {miasStatus === 'failed' && (
              <div role="alert" className="rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-4 text-sm text-(--error)">
                <p>{miasError || 'No se pudieron cargar tus facturas.'}</p>
                <button type="button" onClick={() => void cargarMias()} className="mt-2 font-semibold underline underline-offset-2">
                  Reintentar
                </button>
              </div>
            )}
            {miasStatus === 'succeeded' && mias.length === 0 && (
              <p className="rounded-xl bg-(--surface) p-5 text-center text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                Aún no has creado facturas.
              </p>
            )}
            {miasStatus === 'succeeded' && mias.length > 0 && (
              <ul className="divide-y divide-(--border)/30">
                {mias.map((factura) => (
                  <li key={factura.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-(--text-primary)">
                          {factura.tipoPaquete?.replace('TIPO', 'Paquete ') ?? 'Factura'}
                        </p>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          factura.estado === 'APROBADA'
                            ? 'bg-[color-mix(in_srgb,var(--primario)_12%,var(--background))] text-(--secundario)'
                            : factura.estado === 'RECHAZADA'
                              ? 'bg-[color-mix(in_srgb,var(--error)_10%,var(--background))] text-(--error)'
                              : 'bg-[color-mix(in_srgb,var(--premium)_18%,var(--background))] text-[color-mix(in_srgb,var(--text-primary)_75%,var(--background))]'
                        }`}>
                          {factura.estado}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
                        {formatDate(factura.createdAt)} · Total {formatAmount(factura.monto)}
                        {factura.pagadorUsername ? ` · Pagada por ${factura.pagadorUsername}` : ''}
                      </p>
                    </div>
                    <div className="flex min-w-0 items-center gap-2 sm:max-w-[22rem]">
                      <code className="min-w-0 flex-1 break-all rounded-lg bg-(--surface) px-3 py-2 text-xs font-semibold text-(--text-primary)">
                        {factura.codigo || 'Código no disponible'}
                      </code>
                      {factura.codigo && factura.estado === 'PENDIENTE' && (
                        <button
                          type="button"
                          onClick={() => void copyCode(factura.codigo)}
                          className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-(--secundario) hover:bg-(--surface)"
                        >
                          Copiar
                        </button>
                      )}
                    </div>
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

export default FacturaScreen