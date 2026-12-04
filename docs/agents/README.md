# Agente Kayro — Catálogo de comandos

El agente ejecuta **un comando por tarea**. El usuario invoca con frases como:

- `comando rediseñar: landing de login`
- `desarrollo backend: endpoint de perfil`
- `desarrollo fullstack: módulo financiera`
- `/redisenar AuthScreen`
- `ejecuta jpa-persistencia para RelacionRed`

## Cómo responde el agente

1. Identificar el comando (tabla abajo).
2. Leer el playbook en `docs/agents/commands/<comando>.md`.
3. Ejecutar [preflight](./protocols/preflight.md).
4. Seguir el playbook paso a paso; no saltar capas.
5. Cumplir [definition-of-done](./protocols/definition-of-done.md).
6. Responder breve: qué cambió, archivos tocados, cómo verificar.

## Catálogo

| Comando | Alias de invocación | Playbook | Cuándo |
|---------|---------------------|----------|--------|
| `redisenar` | rediseñar, redesign, UI polish | [redisenar.md](./commands/redisenar.md) | Solo UI/UX visual; sin lógica de negocio nueva |
| `desarrollo-backend` | backend, API, usecase | [desarrollo-backend.md](./commands/desarrollo-backend.md) | Feature o cambio solo servidor (Spring) |
| `desarrollo-frontend` | frontend, pantalla, hook | [desarrollo-frontend.md](./commands/desarrollo-frontend.md) | Feature o cambio solo cliente |
| `desarrollo-fullstack` | fullstack, módulo completo | [desarrollo-fullstack.md](./commands/desarrollo-fullstack.md) | DTOs + API + UI en un solo flujo |
| `desarrollo-dtos` | contracts, DTO, frontera API | [desarrollo-dtos.md](./commands/desarrollo-dtos.md) | Solo alinear DTOs Java ↔ TypeScript |
| `jpa-persistencia` | migrate, schema BD, entidad JPA | [jpa-persistencia.md](./commands/jpa-persistencia.md) | Entidades/relaciones JPA / esquema |
| `auditoria-seguridad` | security audit | [auditoria-seguridad.md](./commands/auditoria-seguridad.md) | Revisión auth/secrets/validación |
| `testing` | tests, cobertura | [testing.md](./commands/testing.md) | Añadir o arreglar pruebas |

## Contexto obligatorio (leer bajo demanda)

| Tema | Doc |
|------|-----|
| Visión + stack | [architecture/overview](../architecture/overview.md) |
| Backend | [architecture/backend](../architecture/backend.md) |
| Frontend | [architecture/frontend](../architecture/frontend.md) |
| Negocio | [business/overview](../business/overview.md) |
| Contratos | [contracts/contracts](../contracts/contracts.md) |
| BD | [database/schema](../database/schema.md) |
| ADRs | [decisions/architecture-decisions](../decisions/architecture-decisions.md) |
| Extenso | [`ARCHITECTURE.md`](../../ARCHITECTURE.md) |

## Reglas globales del agente

- Antes de explorar código: `graphify query|path|explain` (regla del repo).
- No inventar módulos de negocio no pedidos.
- No romper capas ni filtrar entidades JPA al cliente.
- No commits ni push salvo pedido explícito.
- Tras editar código: `graphify update .`
- Preferir archivos existentes como plantilla (`identidad/auth`, `usuario`, `perfil`, `red`).
