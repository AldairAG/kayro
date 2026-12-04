# Comando: `desarrollo-fullstack`

**Invocación:** `desarrollo fullstack …`, `módulo completo …`, `/desarrollo-fullstack …`  
**Alcance:** DTOs + Backend Spring + Frontend en un solo flujo ordenado.

## Lecturas previas

- [overview](../../architecture/overview.md)
- Playbooks: [desarrollo-dtos](./desarrollo-dtos.md), [desarrollo-backend](./desarrollo-backend.md), [desarrollo-frontend](./desarrollo-frontend.md)
- Si hay BD: [jpa-persistencia](./jpa-persistencia.md)

## Pipeline (no reordenar)

```text
A. Aclarar dominio y casos de uso (lista corta)
B. Persistencia   → entidades JPA (si aplica)
C. Backend DTOs   → dto + mapper + UseCase|Query + Controller + Security
D. Frontend       → domain → infra → application → store → presentation → rutas
E. DoD            → protocols/definition-of-done.md
F. graphify update .
```

## Criterios de sincronización

| Elemento | Debe coincidir |
|----------|----------------|
| Path API | `*Api` frontend ↔ `@RequestMapping` backend |
| Shape body/query | DTO Java ↔ types TS |
| Response `data` | Mapper/DTO ↔ tipos UI |
| Auth | JWT filter ↔ token en `ApiBase` / rutas admin |
| Errores | `codeError` / `message` ↔ toasts / UX |

## Anti-patrones

- Empezar por UI inventando endpoints
- Exponer entidad JPA al cliente
- Patrones Prisma/Express/`@tana/contracts` (stack anterior)
- Entregar backend sin security wire-up o frontend sin store/ruta

## Salida

- Mapa feature: DTOs → endpoints → pantallas
- Cómo levantar: `./mvnw spring-boot:run` + `npm run dev`
- Checklist de prueba manual (3–6 pasos)
