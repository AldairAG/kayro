---
name: jpa-persistencia
description: >-
  Cambia entidades JPA, relaciones e índices en Kayro (PostgreSQL vía Spring
  Data). Usar cuando el usuario diga jpa-persistencia, migrate, schema BD,
  o entidad JPA. No usar Prisma.
---

# jpa-persistencia

## Instrucciones

1. Seguir `docs/agents/commands/jpa-persistencia.md`
2. Preflight + actualizar `docs/database/schema.md`
3. Impactar repos/services/use cases/mappers
4. No filtrar entidades al HTTP sin DTO
5. `graphify update .` al final
