# Comando: `jpa-persistencia`

**Invocación:** `jpa persistencia …`, `migrate …`, `entidad JPA …`, `/jpa-persistencia …`  
**Alcance:** Entidades JPA, relaciones, índices e implicaciones de repositorios/servicios.

## Lecturas previas

- [schema.md](../../database/schema.md)
- [backend.md](../../architecture/backend.md)
- ADR-007 / ADR-008 en [architecture-decisions](../../decisions/architecture-decisions.md)

## Procedimiento

1. Confirmar invariantes de negocio (uniques, nullability, cascadas, profundidad de red).
2. Editar/crear entidad bajo `com.kayro.domain.<contexto>/`.
3. Actualizar `JpaRepository` / specs / domain services afectados.
4. Verificar impacto en use cases, queries y mappers.
5. Con `ddl-auto=update`, el esquema local se ajusta al arrancar; **documentar** el cambio en [schema.md](../../database/schema.md).
6. Si el proyecto ya tiene Flyway/Liquibase: añadir migración versionada (no inventar otro ORM).
7. No filtrar la entidad nueva al HTTP sin DTO.

## Reglas

- Preferir índices que respalden búsquedas reales (`email`, `username`, claves de closure)
- Cambios a `RelacionRed` requieren cuidado con el algoritmo de registro (ver [red-referidos](../../business/red-referidos.md))
- No commitear secretos de BD

## Salida

- Diff conceptual del modelo
- Repos/services/use cases tocados
- Nota sobre migración (ddl-auto vs script futuro)
- Cómo verificar (arranque Spring + consulta / test)
