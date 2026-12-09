# Arquitectura — Frontend

Stack: **React 19 + Vite 6 + Redux Toolkit + Tailwind CSS v4 + Axios**.

## Estructura

```text
frontend/src/
├── app/api/                 # ApiBase, tipos de respuesta HTTP
├── assets/
├── components/              # ApiErrorToast, nav (header/footer/sidebars)
├── features/
│   ├── admin/               # pantallas admin
│   ├── financiera/paquetes/ # licencias / paquetes (UI)
│   ├── home/
│   └── identidad/
│       ├── auth/
│       ├── perfil/
│       ├── red/
│       └── usuario/
│           ├── domain/
│           ├── application/   # usecase | query (thunks)
│           ├── infrastructure/# *Api, mappers, storage
│           ├── presentation/  # screens, forms, hooks
│           └── store/         # slice Redux
├── layout/                  # layoutAdmin, layoutUsuario
├── pages/auth/
├── store/                   # configureStore
├── routes.ts
├── App.tsx
├── main.tsx
└── index.css                # tokens de marca Kayro
```

## Capas por feature

| Capa | Responsabilidad |
|------|-----------------|
| Domain | Tipos / DTOs del feature |
| Application | Thunks (`createAsyncThunk`) — use cases y queries |
| Infrastructure | `*Api.ts`, mappers, storage |
| Presentation | Screens, forms, hooks |
| Store | Slice Redux del feature |

## Flujo de datos

```text
Screen → Hook → dispatch(thunk) → *Api → ApiBase → Backend
                              ← slice state ← fulfilled/rejected
```

No llamar Axios desde componentes; no poner reglas de negocio en el slice.

## Estado global

Reducers: `auth`, `perfil`, `red`, `usuario`, `historial`.
`apiBase.setStore(store)` para leer el token desde Redux.

## Auth / routing

Rutas en `routes.ts` + `App.tsx`:

| Área | Rutas |
|------|-------|
| Pública | `/`, `/login`, `/register`, `/forgot-password`, `/:inviterUsername` |
| Usuario | `/usuario/dashboard`, `/usuario/perfil`, `/usuario/red`, `/usuario/licencias`, `/usuario/retiro`, `/usuario/facturas`, `/usuario/transferencias`, `/usuario/soporte`, `/usuario/historial` |
| Admin | `/admin/usuarios`, `/admin/pagos`, `/admin/soporte`, `/admin/retiros` (`ROLE_ADMINISTRADOR`) |

Tras login, redirección por rol JWT (`jwtRole.ts`): admin → `/admin/usuarios`; resto → `/usuario/dashboard`. La ruta `/usuario` también abre el dashboard.
Un **401** limpia sesión y dispara `logout` (sin refresh token).

## Estilos y marca

Tokens en `index.css` (`--primario`, `--secundario`, gradientes Kayro, etc.).  
Preferir tokens existentes; no inventar un design system paralelo sin pedido explícito.

## Checklist al agregar feature frontend

1. Confirmar endpoint/DTO backend (o coordinar fullstack)
2. Crear `features/<contexto>/<feature>/` con capas necesarias
3. DTOs TypeScript alineados al contrato Java
4. `*Api` → thunk → slice → hook → screen
5. Registrar reducer en `store/index.ts`
6. Añadir ruta en `App.tsx` / `routes.ts`

Playbooks: [desarrollo-frontend](../agents/commands/desarrollo-frontend.md), [rediseñar](../agents/commands/redisenar.md)
