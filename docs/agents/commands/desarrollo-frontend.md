# Comando: `desarrollo-frontend`

**Invocación:** `desarrollo frontend …`, `comando frontend …`, `/desarrollo-frontend …`  
**Alcance:** UI + estado + consumo API.  
**Asume:** endpoint/DTOs ya existen (si no → `desarrollo-fullstack` o avisar).

## Lecturas previas

- [frontend.md](../../architecture/frontend.md)
- [contracts.md](../../contracts/contracts.md)
- Feature espejo: `features/identidad/auth` o `perfil` / `red` / `usuario`

## Orden de implementación

```text
1. Confirmar DTO/endpoint en backend (OpenAPI o código Java)
2. domain/           → types
3. infrastructure/   → *Api.ts (+ mapper/storage)
4. application/      → createAsyncThunk (usecase|query)
5. store/            → slice
6. presentation/     → hooks, forms, screens
7. Registrar reducer en store/index.ts
8. Registrar ruta en routes.ts / App.tsx
```

## Flujo de datos obligatorio

```text
Screen → Hook → dispatch(thunk) → *Api → ApiBase → API → slice → UI
```

No llamar Axios desde componentes; no poner reglas de negocio en el slice.

## Reglas UI

- Reutilizar `components/` y tokens de `index.css`
- Si el pedido es “rediseñar” + feature nueva: primero funcional, luego `redisenar`
- Rutas admin solo con `ROLE_ADMINISTRADOR`

## Verificación

```bash
cd frontend && npm run dev
```

## Salida

- Rutas/pantallas nuevas
- Archivos por capa
- Dependencias de API asumidas
