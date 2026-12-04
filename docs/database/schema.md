# Base de datos — Persistencia JPA

ORM: **Spring Data JPA / Hibernate** · DB: **PostgreSQL** · Esquema: entidades bajo `com.kayro.domain`

Hoy el esquema evoluciona con `spring.jpa.hibernate.ddl-auto=update`. **No hay Flyway/Liquibase** todavía; documentar cambios aquí y preferir migraciones versionadas cuando se introduzcan.

## Modelo actual (Identidad)

```text
Usuario 1──1 Perfil
Usuario *──1 Usuario (patrocinador)
Usuario 1──* Usuario (referidosDirectos)
Usuario ↔ Usuario vía RelacionRed (closure: ancestro, descendiente, profundidad)
```

| Entidad | Tabla / notas |
|---------|----------------|
| `Usuario` | `usuarios` — `username`, `email` (índices), password BCrypt, `rol`, `rango`, `visible`, `fechaRegistro`; implementa `UserDetails` |
| `Perfil` | Datos personales (nombre, apellidos, teléfono, país, lada, foto) |
| `RelacionRed` + `RelacionRedId` | Closure table ancestro–descendiente + `profundidad` |

Enums relevantes: `Rol`, `TipoRango` en `domain/identidad/usuario/enums`.

## Reglas para agentes

1. Persistencia vía entidades + `JpaRepository` / `JpaSpecificationExecutor` en **Domain** (estilo actual del repo).
2. Controllers y clientes **nunca** reciben entidades JPA crudas: DTO + mapper.
3. Cambios de modelo: editar entidad → verificar impacto en repos/services/use cases → actualizar este doc.
4. Índices/uniques deben reflejar invariantes (`email`, `username`).
5. Batch JDBC configurado (`hibernate.jdbc.batch_size=25`); respetar si se hacen inserts masivos de red.
6. Cuando exista Flyway/Liquibase: no depender solo de `ddl-auto=update` en producción.

## Variables

| Variable | Uso |
|----------|-----|
| `DB_URL` | JDBC URL PostgreSQL |
| `DB_USER_NAME` | Usuario |
| `DB_PASSWORD` | Password |

Playbook: [jpa-persistencia](../agents/commands/jpa-persistencia.md)
