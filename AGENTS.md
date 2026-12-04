# AGENTS.md — Kayro

Reglas de operación para agentes que trabajan en este repositorio.

## Stack real (no usar el stack Node/Express legacy)

| Área | Tecnología |
|------|------------|
| Frontend | React 19 + Vite + Redux Toolkit + Tailwind v4 + Axios |
| Backend | Java 19 + Spring Boot + JPA + PostgreSQL + Spring Security + JWT |
| Contratos | DTOs Java + tipos TypeScript locales (sin `@tana/contracts`) |
| Docs | `docs/` + `ARCHITECTURE.md` |

## Arranque

1. Leer este archivo y `docs/agents/README.md`.
2. Elegir **un** comando del catálogo y abrir su playbook.
3. Ejecutar preflight (`docs/agents/protocols/preflight.md`).
4. Orientarse con `graphify` antes de Grep/Read exploratorio.
5. Cumplir definition-of-done y correr `graphify update .` tras editar código.

## Comandos

`redisenar` · `desarrollo-backend` · `desarrollo-frontend` · `desarrollo-fullstack` · `desarrollo-dtos` · `jpa-persistencia` · `auditoria-seguridad` · `testing`

## Reglas duras

- No inventar módulos de negocio no pedidos.
- No filtrar entidades JPA al cliente.
- No reintroducir Prisma, Express, pnpm workspaces ni `@tana/contracts`.
- Mantener el paquete `com.kayro.aplication` hasta un rename coordinado.
- Sin commits/push salvo pedido explícito del usuario.
- Preferir plantillas existentes: `identidad/auth`, `usuario`, `perfil`, `red`.

## Fuentes de verdad

Si divergen código y docs, **prevalece el código**; actualizar docs en el mismo cambio cuando sea razonable.
