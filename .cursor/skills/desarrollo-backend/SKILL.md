---
name: desarrollo-backend
description: >-
  Implementa features o cambios solo en el backend Kayro (domain JPA,
  aplication use cases/queries/controllers Spring). Usar cuando el usuario
  diga desarrollo backend, comando backend, API, use case, o endpoint.
---

# desarrollo-backend

## Instrucciones

1. Seguir `docs/agents/commands/desarrollo-backend.md`
2. Preflight: `docs/agents/protocols/preflight.md`
3. Orden: domain → JPA impact → DTO/mapper → UseCase|Query → Controller → SecurityConfig
4. Usar `identidad` (`auth`, `usuario`, `perfil`, `red`) como plantilla
5. DoD: `docs/agents/protocols/definition-of-done.md`
6. `graphify update .` al final
