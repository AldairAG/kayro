import { useEffect, useState } from 'react'
import { useRed } from '../hooks/useRed'

const niveles = Array.from({ length: 7 }, (_, index) => index + 1)
type RedView = 'tabla' | 'genealogia'

function RedScreen() {
  const { red, status, error, usuarioId, username, cargar } = useRed()
  const [activeView, setActiveView] = useState<RedView>('tabla')

  useEffect(() => {
    if (usuarioId !== null && status === 'idle') {
      void cargar()
    }
  }, [cargar, status, usuarioId])

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-(--surface) px-4 py-6 sm:px-8 sm:py-10">
      <div>
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-(--secundario)">
            Crecimiento de comunidad
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-(--text-primary) sm:text-4xl">
            Mi red
          </h1>
          <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] sm:text-base">
            Consulta las personas que forman parte de tu red de referidos.
          </p>
        </div>

        <section className="rounded-3xl border border-[color-mix(in_srgb,var(--border)_25%,var(--background))] bg-(--background) p-5 shadow-[0_20px_60px_-44px_color-mix(in_srgb,var(--quinario)_30%,transparent)] sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-(--secundario)">
                Tu comunidad
              </p>
              <h2 className="text-xl font-semibold tracking-tight text-(--text-primary)">
                Integrantes
              </h2>
              {status === 'succeeded' && (
                <p className="mt-1.5 text-sm text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                  {red.length} {red.length === 1 ? 'integrante' : 'integrantes'} en tu red
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => void cargar()}
              disabled={status === 'loading' || usuarioId === null}
              className="rounded-xl border border-[color-mix(in_srgb,var(--border)_35%,var(--background))] bg-(--background) px-4 py-2.5 text-sm font-semibold text-(--text-primary) transition hover:bg-(--surface) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'loading' ? 'Cargando…' : 'Actualizar'}
            </button>
          </div>

          {status === 'succeeded' && red.length > 0 && (
            <div
              role="tablist"
              aria-label="Vista de la red"
              className="mb-6 inline-flex rounded-xl border border-[color-mix(in_srgb,var(--border)_28%,var(--background))] bg-(--surface) p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'tabla'}
                onClick={() => setActiveView('tabla')}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) ${
                  activeView === 'tabla'
                    ? 'bg-(--quinario) text-(--background) shadow-sm'
                    : 'text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] hover:text-(--text-primary)'
                }`}
              >
                Tabla
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'genealogia'}
                onClick={() => setActiveView('genealogia')}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) ${
                  activeView === 'genealogia'
                    ? 'bg-(--quinario) text-(--background) shadow-sm'
                    : 'text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))] hover:text-(--text-primary)'
                }`}
              >
                Genealogía
              </button>
            </div>
          )}

          {usuarioId === null && (
            <p
              role="alert"
              className="rounded-2xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] px-5 py-8 text-center text-sm leading-6 text-(--error)"
            >
              No se encontró el usuario de la sesión. Inicia sesión nuevamente para consultar tu red.
            </p>
          )}

          {usuarioId !== null && status === 'loading' && (
            <div role="status" className="flex flex-col items-center justify-center gap-3 py-12">
              <span className="h-8 w-8 animate-spin rounded-full border-2 border-[color-mix(in_srgb,var(--primario)_18%,var(--background))] border-t-(--primario)" aria-hidden="true" />
              <p className="text-sm text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                Cargando tu red…
              </p>
            </div>
          )}

          {usuarioId !== null && status === 'failed' && (
            <div className="rounded-2xl bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] px-5 py-8 text-center">
              <p role="alert" className="text-sm text-(--error)">{error}</p>
              <button
                type="button"
                onClick={() => void cargar()}
                className="mt-4 rounded-xl bg-(--quinario) px-4 py-2.5 text-sm font-semibold text-(--background) transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario)"
              >
                Reintentar
              </button>
            </div>
          )}

          {status === 'succeeded' && red.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[color-mix(in_srgb,var(--border)_45%,var(--background))] bg-(--surface) px-5 py-12 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--primario)_10%,var(--background))] text-lg font-bold text-(--primario)">
                K
              </span>
              <p className="mt-4 text-sm font-medium text-(--text-primary)">
                Aún no hay integrantes en tu red.
              </p>
            </div>
          )}

          {status === 'succeeded' && red.length > 0 && (
            <div className="space-y-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {niveles.map((nivel) => {
                  const cantidad = red.filter((usuario) => usuario.nivel === nivel).length
                  return (
                    <div
                      key={nivel}
                      className="rounded-2xl border border-[color-mix(in_srgb,var(--border)_24%,var(--background))] bg-(--surface) px-3 py-4 text-center"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                        Nivel {nivel}
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-(--quinario)">
                        {cantidad}
                      </p>
                    </div>
                  )
                })}
              </div>

              {activeView === 'tabla' ? (
                <div className="overflow-x-auto rounded-2xl border border-[color-mix(in_srgb,var(--border)_25%,var(--background))]">
                  <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                    <thead className="bg-(--surface) text-[10px] uppercase tracking-[0.12em] text-[color-mix(in_srgb,var(--text-primary)_60%,var(--background))]">
                      <tr>
                        <th scope="col" className="px-5 py-3.5 font-semibold">Nombre</th>
                        <th scope="col" className="px-5 py-3.5 font-semibold">Usuario</th>
                        <th scope="col" className="px-5 py-3.5 font-semibold">Nivel</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[color-mix(in_srgb,var(--border)_20%,var(--background))]">
                      {red.map((usuario) => (
                        <tr
                          key={usuario.id}
                          className="text-[color-mix(in_srgb,var(--text-primary)_75%,var(--background))] transition-colors hover:bg-(--surface)"
                        >
                          <td className="px-5 py-4 font-medium text-(--text-primary)">
                            {[usuario.nombre, usuario.apellidos].filter(Boolean).join(' ') ||
                              usuario.username ||
                              'Sin nombre'}
                          </td>
                          <td className="px-5 py-4">{usuario.username || '—'}</td>
                          <td className="px-5 py-4">Nivel {usuario.nivel}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-[color-mix(in_srgb,var(--border)_25%,var(--background))] bg-(--surface) p-4 sm:p-6">
                  <div className="mx-auto min-w-[720px] space-y-5">
                    <div className="flex justify-center">
                      <div className="w-[220px] rounded-2xl border border-[color-mix(in_srgb,var(--primario)_20%,var(--background))] bg-(--quinario) px-4 py-4 text-center text-(--background) shadow-[0_16px_36px_-24px_color-mix(in_srgb,var(--quinario)_70%,transparent)]">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-(--terciario)">Tu cuenta</p>
                        <p className="mt-2 truncate text-sm font-bold">{username || 'Usuario principal'}</p>
                      </div>
                    </div>

                    {niveles.map((nivel) => {
                      const integrantes = red.filter((usuario) => usuario.nivel === nivel)
                      if (integrantes.length === 0) {
                        return null
                      }

                      const width = `${Math.min(100, 30 + nivel * 9)}%`
                      return (
                        <div key={nivel} className="space-y-2" style={{ width, marginInline: 'auto' }}>
                          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--text-primary)_55%,var(--background))]">
                            Nivel {nivel}
                          </p>
                          <div
                            className="grid gap-2"
                            style={{ gridTemplateColumns: `repeat(${Math.min(integrantes.length, 4)}, minmax(0, 1fr))` }}
                          >
                            {integrantes.map((usuario) => (
                              <div
                                key={usuario.id}
                                className="min-w-0 rounded-xl border border-[color-mix(in_srgb,var(--border)_30%,var(--background))] bg-(--background) px-3 py-3 text-center"
                              >
                                <p className="truncate text-sm font-semibold text-(--text-primary)">
                                  {[usuario.nombre, usuario.apellidos].filter(Boolean).join(' ') || usuario.username || 'Sin nombre'}
                                </p>
                                {usuario.username && (
                                  <p className="mt-1 truncate text-xs text-[color-mix(in_srgb,var(--text-primary)_55%,var(--background))]">
                                    @{usuario.username}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default RedScreen
