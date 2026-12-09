import { useEffect, useState, type FormEvent } from 'react'
import type { ConceptoTransaccion } from '../../domain/historial.dto'
import type { TransaccionHistorial } from '../../domain/historial.types'
import { useHistorial } from '../hooks/useHistorial'

const pageSizeOptions = [10, 25, 50, 100]

const conceptLabels: Record<ConceptoTransaccion, string> = {
  DEPOSITO: 'Depósito',
  RETIRO_WALLET_DIVIDENDO: 'Retiro de wallet de dividendo',
  RETIRO_WALLET_COMISION: 'Retiro de wallet de comisión',
  PAGO_DIVIDENDO: 'Pago de dividendo',
  PAGO_INTERES_COMPUESTO: 'Pago de interés compuesto',
  TRANSFERENCIA_INTERNA: 'Transferencia interna',
  PAGO_FACTURA: 'Pago de factura',
}

const transactionTypeLabels: Record<TransaccionHistorial['tipo'], string> = {
  INGRESO: 'Ingreso',
  RETIRO: 'Retiro',
  INGRESO_TRANSFERENCIA: 'Transferencia recibida',
  INGRESO_BONO: 'Bono recibido',
  EGRESO_TRANSFERENCIA: 'Transferencia enviada',
}

const walletTypeLabels: Record<NonNullable<TransaccionHistorial['walletTipo']>, string> = {
  WALLET_DIVIDENDO: 'Wallet de dividendo',
  WALLET_COMISION: 'Wallet de comisión',
}

function formatAmount(amount: number | null): string {
  if (amount === null) return '—'
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount)
}

function formatDate(value: string | null): string {
  if (!value) return 'Fecha no disponible'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? 'Fecha no disponible'
    : date.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })
}

function walletName(transaction: TransaccionHistorial): string {
  if (transaction.walletNombre) return transaction.walletNombre
  if (transaction.walletTipo) return walletTypeLabels[transaction.walletTipo]
  return 'Wallet'
}

function isIncome(transaction: TransaccionHistorial): boolean {
  return (
    transaction.tipo === 'INGRESO' ||
    transaction.tipo === 'INGRESO_TRANSFERENCIA' ||
    transaction.tipo === 'INGRESO_BONO'
  )
}

function HistorialScreen() {
  const { data, query, status, error, isAuthenticated, cargar } = useHistorial()
  const [fechaInicio, setFechaInicio] = useState('')
  const [fechaFin, setFechaFin] = useState('')
  const [concepto, setConcepto] = useState<ConceptoTransaccion | ''>('')
  const [filterError, setFilterError] = useState<string | null>(null)

  useEffect(() => {
    if (isAuthenticated && status === 'idle') {
      void cargar({ pagina: 0, tamanio: 10 })
    }
  }, [cargar, isAuthenticated, status])

  const handleFilter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (fechaInicio && fechaFin && fechaInicio > fechaFin) {
      setFilterError('La fecha inicial no puede ser posterior a la fecha final.')
      return
    }

    setFilterError(null)
    void cargar({
      ...(fechaInicio ? { fechaInicio } : {}),
      ...(fechaFin ? { fechaFin } : {}),
      ...(concepto ? { concepto } : {}),
      pagina: 0,
      tamanio: query.tamanio,
    })
  }

  const handleResetFilters = () => {
    setFechaInicio('')
    setFechaFin('')
    setConcepto('')
    setFilterError(null)
    void cargar({ pagina: 0, tamanio: query.tamanio })
  }

  const handlePageChange = (pagina: number) => {
    if (status === 'loading') return
    void cargar({ ...query, pagina })
  }

  const pageCount = Math.max(1, data.totalPages)
  const currentPage = data.number + 1
  const firstItem = data.totalElements === 0 ? 0 : data.number * data.size + 1
  const lastItem = Math.min(data.totalElements, data.number * data.size + data.content.length)

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Actividad de cuenta
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Historial de transacciones
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
            Consulta tus movimientos, conceptos, wallets y cambios de saldo. Puedes filtrar por fechas y concepto.
          </p>
        </header>

        <section className="mb-6 rounded-3xl border border-(--border)/35 bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-(--text-primary)">Filtrar movimientos</h2>
            <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
              Las fechas inicial y final son inclusivas.
            </p>
          </div>

          <form
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1.2fr_auto_auto]"
            onSubmit={handleFilter}
          >
            <div>
              <label htmlFor="historial-fecha-inicio" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                Desde
              </label>
              <input
                id="historial-fecha-inicio"
                type="date"
                value={fechaInicio}
                max={fechaFin || undefined}
                onChange={(event) => {
                  setFechaInicio(event.target.value)
                  setFilterError(null)
                }}
                className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20"
              />
            </div>
            <div>
              <label htmlFor="historial-fecha-fin" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                Hasta
              </label>
              <input
                id="historial-fecha-fin"
                type="date"
                value={fechaFin}
                min={fechaInicio || undefined}
                onChange={(event) => {
                  setFechaFin(event.target.value)
                  setFilterError(null)
                }}
                className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20"
              />
            </div>
            <div>
              <label htmlFor="historial-concepto" className="mb-2 block text-sm font-semibold text-(--text-primary)">
                Concepto
              </label>
              <select
                id="historial-concepto"
                value={concepto}
                onChange={(event) => {
                  setConcepto(event.target.value as ConceptoTransaccion | '')
                  setFilterError(null)
                }}
                className="min-h-12 w-full rounded-xl border border-(--border)/50 bg-(--background) px-3 text-sm text-(--text-primary) outline-none transition focus:border-(--primario) focus:ring-2 focus:ring-(--primario)/20"
              >
                <option value="">Todos los conceptos</option>
                {Object.entries(conceptLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="min-h-12 self-end rounded-xl bg-(--quinario) px-5 py-3 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-55"
            >
              Aplicar filtros
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              disabled={status === 'loading' || (!fechaInicio && !fechaFin && !concepto)}
              className="min-h-12 self-end rounded-xl border border-(--border)/45 px-5 py-3 text-sm font-semibold text-(--text-primary) transition hover:bg-(--surface) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-50"
            >
              Limpiar
            </button>
          </form>

          {filterError && (
            <p role="alert" className="mt-4 rounded-xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] p-3 text-sm text-(--error)">
              {filterError}
            </p>
          )}
        </section>

        <section className="overflow-hidden rounded-3xl border border-(--border)/35 bg-(--background) shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--border)/25 px-5 py-5 sm:px-7">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-(--secundario)">
                Tus movimientos
              </p>
              <h2 className="text-xl font-semibold tracking-tight text-(--text-primary)">
                Transacciones
              </h2>
              {status === 'succeeded' && (
                <p className="mt-1.5 text-sm text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                  {data.totalElements} {data.totalElements === 1 ? 'movimiento' : 'movimientos'}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => void cargar(query)}
              disabled={status === 'loading'}
              className="rounded-xl border border-(--border)/40 bg-(--background) px-4 py-2.5 text-sm font-semibold text-(--text-primary) transition hover:bg-(--surface) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'loading' ? 'Actualizando…' : 'Actualizar'}
            </button>
          </div>

          {status === 'loading' && (
            <div role="status" className="flex items-center justify-center gap-3 px-5 py-10">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-[color-mix(in_srgb,var(--primario)_18%,var(--background))] border-t-(--primario)" aria-hidden="true" />
              <p className="text-sm text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))]">
                Cargando transacciones…
              </p>
            </div>
          )}

          {status === 'failed' && (
            <div className="m-5 rounded-2xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] px-5 py-8 text-center sm:m-7">
              <p role="alert" className="text-sm text-(--error)">
                {error || 'No se pudo cargar el historial.'}
              </p>
              <button
                type="button"
                onClick={() => void cargar(query)}
                className="mt-4 rounded-xl bg-(--quinario) px-4 py-2.5 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario)"
              >
                Reintentar
              </button>
            </div>
          )}

          {status === 'succeeded' && data.content.length === 0 && (
            <div className="m-5 rounded-2xl border border-dashed border-(--border)/45 bg-(--surface) px-5 py-12 text-center sm:m-7">
              <span aria-hidden="true" className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))] text-xl font-bold text-(--primario)">
                $
              </span>
              <p className="mt-4 text-sm font-medium text-(--text-primary)">
                No hay transacciones para mostrar.
              </p>
              <p className="mt-1 text-sm text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
                Prueba con otros filtros o vuelve a consultar más tarde.
              </p>
            </div>
          )}

          {status === 'succeeded' && data.content.length > 0 && (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[980px] border-collapse text-left text-sm">
                  <thead className="bg-(--surface) text-[10px] uppercase tracking-[0.12em] text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                    <tr>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Fecha</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Concepto</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Movimiento</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Wallet</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Saldo anterior → posterior</th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">Descripción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[color-mix(in_srgb,var(--border)_20%,var(--background))]">
                    {data.content.map((transaction) => {
                      const income = isIncome(transaction)
                      return (
                        <tr key={transaction.id} className="align-top text-[color-mix(in_srgb,var(--text-primary)_75%,var(--background))] transition-colors hover:bg-(--surface)">
                          <td className="whitespace-nowrap px-5 py-4 text-xs">
                            {formatDate(transaction.createdAt)}
                          </td>
                          <td className="px-5 py-4 font-medium text-(--text-primary)">
                            {conceptLabels[transaction.concepto]}
                          </td>
                          <td className={`whitespace-nowrap px-5 py-4 font-semibold ${income ? 'text-(--secundario)' : 'text-(--error)'}`}>
                            <span className="block">
                              {transaction.monto === null
                                ? '—'
                                : `${income ? '+' : '−'}${formatAmount(transaction.monto)}`}
                            </span>
                            <span className="mt-1 block text-[11px] font-normal text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                              {transactionTypeLabels[transaction.tipo]}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <span className="block font-medium text-(--text-primary)">{walletName(transaction)}</span>
                            {transaction.walletId !== null && (
                              <span className="mt-1 block text-xs text-[color-mix(in_srgb,var(--text-primary)_55%,var(--background))]">
                                Wallet #{transaction.walletId}
                              </span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-xs">
                            {formatAmount(transaction.saldoAnterior)}
                            <span className="mx-2 text-[color-mix(in_srgb,var(--text-primary)_45%,var(--background))]">→</span>
                            <span className="font-semibold text-(--text-primary)">
                              {formatAmount(transaction.saldoPosterior)}
                            </span>
                          </td>
                          <td className="max-w-xs whitespace-pre-wrap break-words px-5 py-4 text-xs leading-5">
                            {transaction.descripcion || '—'}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <footer className="flex flex-col gap-4 border-t border-(--border)/25 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <p className="text-xs text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                  Mostrando {firstItem}–{lastItem} de {data.totalElements}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="historial-page-size" className="mr-1 text-xs text-[color-mix(in_srgb,var(--text-primary)_62%,var(--background))]">
                    Por página
                  </label>
                  <select
                    id="historial-page-size"
                    value={query.tamanio}
                    onChange={(event) => void cargar({ ...query, pagina: 0, tamanio: Number(event.target.value) })}
                    className="h-9 rounded-lg border border-(--border)/45 bg-(--background) px-2 text-xs text-(--text-primary) outline-none focus:border-(--primario) disabled:opacity-55"
                  >
                    {pageSizeOptions.map((size) => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handlePageChange(0)}
                    disabled={currentPage <= 1}
                    aria-label="Ir a la primera página"
                    className="h-9 rounded-lg border border-(--border)/45 px-3 text-xs font-semibold text-(--text-primary) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    «
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePageChange(data.number - 1)}
                    disabled={currentPage <= 1}
                    className="h-9 rounded-lg border border-(--border)/45 px-3 text-xs font-semibold text-(--text-primary) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Anterior
                  </button>
                  <span aria-live="polite" className="px-2 text-xs font-semibold text-(--text-primary)">
                    Página {currentPage} de {pageCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => handlePageChange(data.number + 1)}
                    disabled={currentPage >= data.totalPages}
                    className="h-9 rounded-lg border border-(--border)/45 px-3 text-xs font-semibold text-(--text-primary) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Siguiente
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePageChange(data.totalPages - 1)}
                    disabled={currentPage >= data.totalPages}
                    aria-label="Ir a la última página"
                    className="h-9 rounded-lg border border-(--border)/45 px-3 text-xs font-semibold text-(--text-primary) hover:bg-(--surface) disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    »
                  </button>
                </div>
              </footer>
            </>
          )}
        </section>
      </div>
    </main>
  )
}

export default HistorialScreen