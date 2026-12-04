# Comando: `desarrollo-dtos`

**Invocación:** `desarrollo dtos …`, `actualizar DTO …`, `contracts …`, `/desarrollo-dtos …`  
**Alcance:** Frontera API (DTOs Java ↔ tipos TypeScript). Sin UI de negocio nueva ni use cases salvo sync mínima.

## Lecturas previas

- [contracts.md](../../contracts/contracts.md)
- [backend.md](../../architecture/backend.md)

## Procedimiento

1. Ubicar contexto (`identidad/...`, futuro `financiera/...`).
2. Crear/actualizar DTO Java en `aplication/<contexto>/dto`.
3. Actualizar mapper si el shape cambió.
4. Espejo TypeScript en `features/.../domain/` (+ mapper infra si aplica).
5. Buscar consumidores (`graphify` / grep) en backend y frontend.
6. Si el usuario **solo** pidió DTOs: reportar breaking changes y consumidores; editar sync solo si lo pide.
7. Si pidió sincronizar consumidores: continuar con backend/frontend o sugerir `desarrollo-fullstack`.

## Reglas

- No exportar entidades JPA ni detalles de Spring Security al cliente
- Mantener envelope `ApiResponseWrapper`
- Códigos `message` / `codeError` estables o documentar breaking

## Salida

- Contratos añadidos/cambiados (Java + TS)
- Breaking: sí/no
- Lista de consumidores impactados
