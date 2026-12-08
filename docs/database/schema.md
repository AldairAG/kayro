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
| `Solicitud` | `solicitudes` — datos comunes (`tipoSolicitud`, `fechaSolicitud`, `estadoSolicitud`, `descripcion`) |
| `SolicitudCompraPaquete` | `solicitudes_compra_paquete` — subtipo unido por `id` (`JOINED`), `tipoPaquete`, `monto` y `usuario_id` |
| `SolicitudRetiro` | `solicitudes_retiro` — subtipo unido a `solicitudes` por `id` (`JOINED`) |

`Paquete` se vincula 1:1 con `Usuario` por `usuario_id`. Cada usuario puede registrar solicitudes de compra de paquete; al aprobar una pendiente, se actualiza su paquete activo con el tipo solicitado. Las solicitudes se conservan como historial en las tablas de solicitudes.

Enums relevantes: `Rol`, `TipoRango` en `domain/identidad/usuario/enums`.

## Modelo Historial financiero

| Entidad | Tabla / notas |
|---------|----------------|
| `Transaccion` | `transacciones` — concepto y tipo, monto, saldos anterior/posterior, descripción, timestamps, `usuario_id` y `wallet_id`; consultada por usuario autenticado con filtros opcionales de fecha y concepto y paginación |

Enums: `ConceptoTransaccion`, `TipoTransaccion` en `domain/hisotrial/enums`. El módulo reutiliza esta entidad y no requiere cambio de esquema para exponer el historial.

## Modelo Support

```text
SupportCategory 1──* SupportTicket
SupportTicket 1──* SupportMessage 1──* SupportAttachment
SupportTicket 1──* SupportAssignment
```

| Entidad | Tabla / notas |
|---------|----------------|
| `SupportCategory` | `support_categories` — `name`, `description`, `active` |
| `SupportTicket` | `support_tickets` — `user_id` (Long, sin FK JPA a Usuario), `subject`, `status`, `priority`, `category_id`, timestamps, `resolved_at`; índices `user_id`, `status` |
| `SupportMessage` | `support_messages` — `ticket_id`, `sender_id` (Long), `content`, `type`, `created_at`, `read_at` |
| `SupportAttachment` | `support_attachments` — `message_id`, `fileName`, `fileUrl`, `contentType`, `uploaded_at` |
| `SupportAssignment` | `support_assignments` — `ticket_id`, `admin_id` (Long, admin Identity), `assigned_at`, `ended_at` |

Enums: `TicketStatus`, `TicketPriority`, `MessageType` en `domain/support/enums`. Identity solo se referencia por IDs; no hay `@ManyToOne` a `Usuario`.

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
