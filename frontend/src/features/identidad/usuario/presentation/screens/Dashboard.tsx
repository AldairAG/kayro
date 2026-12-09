import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../../../../store'
import { obtenerUsuarioActual } from '../../application/query/obtenerUsuarioActual'

function formatRegistrationDate(value: string | null) {
  if (!value) return 'No disponible'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'No disponible'

  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function formatWalletBalance(value: number | null) {
  if (value === null) return 'No disponible'

  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

function Dashboard() {
  const dispatch = useDispatch<AppDispatch>()
  const { currentUser, currentUserStatus, currentUserError } = useSelector(
    (state: RootState) => state.usuario,
  )

  if (currentUserStatus === 'idle' || currentUserStatus === 'loading') {
    return (
      <main
        aria-live="polite"
        className="grid min-h-[calc(100vh-4.5rem)] place-items-center bg-(--surface) px-4 py-8"
      >
        <p className="text-sm font-medium text-(--text-primary)">
          Cargando la información de tu cuenta...
        </p>
      </main>
    )
  }

  if (currentUserStatus === 'failed' || !currentUser) {
    return (
      <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-8 sm:px-8">
        <section
          aria-live="polite"
          className="mx-auto max-w-3xl rounded-3xl border border-(--error)/30 bg-(--background) p-6 shadow-sm sm:p-8"
        >
          <h1 className="text-xl font-semibold text-(--text-primary)">
            No se pudo cargar tu dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-(--text-primary)/70">
            {currentUserError || 'No se encontró la información de tu cuenta.'}
          </p>
          <button
            type="button"
            onClick={() => void dispatch(obtenerUsuarioActual())}
            className="mt-5 rounded-xl bg-(--quinario) px-5 py-3 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario)"
          >
            Reintentar
          </button>
        </section>
      </main>
    )
  }

  const fullName =
    [currentUser.nombre, currentUser.apellidos].filter(Boolean).join(' ') ||
    currentUser.username
  const wallets = currentUser.wallets ?? []
  const activeWallets = wallets.filter((wallet) => wallet.activo !== false)
  const totalBalance = activeWallets.reduce(
    (total, wallet) => total + (wallet.saldo ?? 0),
    0,
  )

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Espacio personal
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Hola, {fullName}
          </h1>
          <p className="mt-3 text-sm leading-6 text-(--text-primary)/65 sm:text-base">
            Este es el resumen de tu cuenta Kayro.
          </p>
        </header>

        <section
          aria-label="Resumen de cuenta"
          className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <article className="rounded-3xl bg-(--quinario) p-6 text-(--background) shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(--background)/65">
              Rango
            </p>
            <p className="mt-4 text-2xl font-semibold">
              {currentUser.rango?.replace('RANGO_', 'Rango ') ?? 'No asignado'}
            </p>
          </article>
          <article className="rounded-3xl border border-(--border)/35 bg-(--background) p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(--text-primary)/60">
              Wallets activas
            </p>
            <p className="mt-4 text-2xl font-semibold text-(--text-primary)">
              {activeWallets.length}
            </p>
          </article>
          <article className="rounded-3xl border border-(--border)/35 bg-(--background) p-6 shadow-sm sm:col-span-2 lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(--text-primary)/60">
              Saldo en wallets activas
            </p>
            <p className="mt-4 text-2xl font-semibold text-(--text-primary)">
              {formatWalletBalance(totalBalance)}
            </p>
          </article>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-6 shadow-sm sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-(--secundario)">
              Cuenta Kayro
            </p>
            <h2 className="mt-2 text-xl font-semibold text-(--text-primary)">
              Tus datos
            </h2>
            <dl className="mt-6 divide-y divide-(--border)/25">
              <div className="py-4">
                <dt className="text-xs text-(--text-primary)/60">Nombre</dt>
                <dd className="mt-1 break-words text-sm font-medium text-(--text-primary)">
                  {fullName}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-(--text-primary)/60">Usuario</dt>
                <dd className="mt-1 break-all text-sm font-medium text-(--text-primary)">
                  {currentUser.username || 'No disponible'}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-(--text-primary)/60">Correo electrónico</dt>
                <dd className="mt-1 break-all text-sm font-medium text-(--text-primary)">
                  {currentUser.email || 'No disponible'}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-(--text-primary)/60">Fecha de registro</dt>
                <dd className="mt-1 text-sm font-medium text-(--text-primary)">
                  {formatRegistrationDate(currentUser.fechaRegistro ?? currentUser.createdAt)}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-3xl border border-(--border)/35 bg-(--background) p-6 shadow-sm sm:p-8">
            <div className="mb-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-(--secundario)">
                Resumen financiero
              </p>
              <h2 className="mt-2 text-xl font-semibold text-(--text-primary)">
                Tus wallets
              </h2>
            </div>
            {wallets.length === 0 ? (
              <p className="rounded-2xl bg-(--surface) px-4 py-5 text-sm text-(--text-primary)/70">
                Aún no tienes wallets disponibles.
              </p>
            ) : (
              <ul className="divide-y divide-(--border)/25">
                {wallets.map((wallet) => (
                  <li
                    key={wallet.id}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-sm font-semibold text-(--text-primary)">
                        {wallet.nombre ||
                          (wallet.tipo === 'WALLET_DIVIDENDO'
                            ? 'Dividendos'
                            : wallet.tipo === 'WALLET_COMISION'
                              ? 'Comisiones'
                              : 'Wallet')}
                      </p>
                      <p className="mt-1 text-xs text-(--text-primary)/60">
                        {wallet.activo === false ? 'Inactiva' : 'Activa'}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-(--text-primary)">
                      {formatWalletBalance(wallet.saldo)}
                    </p>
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

export default Dashboard