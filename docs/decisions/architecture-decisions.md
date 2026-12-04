# Architecture Decision Records (ADR)

Decisiones vigentes de Kayro. No reinventar sin ADR nuevo o pedido explícito del usuario.

## ADR-001 — Dos apps independientes (sin monorepo contracts)

**Decisión:** `frontend/` y `backend/` separados; sin pnpm workspaces ni paquete de contratos compartido.  
**Por qué:** El backend es Spring Boot (Java) y el frontend TypeScript; un paquete Zod compartido no aplica.  
**Consecuencia:** DTOs duplicados de forma consciente; OpenAPI como camino a sincronización.

## ADR-002 — Clean Architecture pragmática en Spring

**Decisión:** `domain` (entidades JPA + repos + services) + `aplication` (use cases, queries, DTOs, controllers) + cross-cutting.  
**Por qué:** Separación CQRS/HTTP sin forzar un dominio 100% puro libre de JPA en el estado actual.  
**Consecuencia:** El dominio conoce JPA; no introducir Express/Prisma patterns.

## ADR-003 — Features por capas en frontend

**Decisión:** Cada feature con `domain` / `application` / `infrastructure` / `presentation` / `store` según necesidad.  
**Por qué:** Misma disciplina de fronteras; Redux/API aislados de UI.

## ADR-004 — Frontera API = DTOs duales (+ OpenAPI futuro)

**Decisión:** Contratos en DTOs Java y tipos TS locales; springdoc documenta la API.  
**Por qué:** Tipado nativo por stack. Evolución deseada: generar tipos TS desde OpenAPI.

## ADR-005 — CQRS ligero

**Decisión:** `*UseCase` (escritura) y `*Query` (lectura) separados; misma DB.  
**Por qué:** Claridad sin event bus temprano.

## ADR-006 — Auth JWT Bearer único

**Decisión:** Un access token HS256 vía `JwtHelper` + `JwtAuthenticationFilter`; sin refresh en BD.  
**Por qué:** Simplicidad actual. 401 → logout en cliente.  
**Consecuencia:** Sesiones largas requieren re-login o futura ADR de refresh.

## ADR-007 — Red como closure table

**Decisión:** `RelacionRed` con profundidad; consultas hasta nivel 7.  
**Por qué:** Lecturas de red eficientes frente a recorrer solo el árbol de patrocinador.

## ADR-008 — Persistencia Hibernate ddl-auto (transitorio)

**Decisión:** `ddl-auto=update` mientras no haya Flyway/Liquibase.  
**Por qué:** Velocidad de iteración temprana.  
**Consecuencia:** Producción debería migrar a migraciones versionadas (mejora recomendada).

## Cómo añadir un ADR

1. Número siguiente `ADR-00N`.
2. Secciones: Contexto, Decisión, Consecuencias, Alternativas descartadas.
3. Actualizar playbooks de agentes si cambia un flujo de desarrollo.
