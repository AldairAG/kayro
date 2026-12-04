# Protocolo — Definition of Done

Una tarea de agente está terminada solo si cumple lo aplicable:

## General

- [ ] Alcance pedido cubierto; nada extra no solicitado
- [ ] Convenciones de nombres y carpetas del proyecto Kayro
- [ ] Sin secretos en código ni en docs
- [ ] `graphify update .` tras cambios de código
- [ ] Resumen final: cambios, cómo probar, riesgos

## Backend

- [ ] Capas respetadas (`domain` / `aplication` / cross-cutting)
- [ ] Controllers delgados; lógica en use cases / domain services
- [ ] DTOs + mappers (sin filtrar entidades JPA)
- [ ] Errores tipados (`AppError` / `AppException`) + `ApiResponseWrapper`
- [ ] Rutas públicas actualizadas en `SecurityConfig` si aplica

## Frontend

- [ ] Feature en capas (`domain` / `application` / `infrastructure` / `presentation` / `store`)
- [ ] Store/rutas actualizados si aplica
- [ ] Tipos alineados con DTOs del backend
- [ ] HTTP solo vía `*Api` / `ApiBase`

## Fullstack / DTOs

- [ ] DTO Java y tipo TS sincronizados
- [ ] Path/método/envelope coinciden
- [ ] Si cambió persistencia: entidades y [schema.md](../../database/schema.md) al día

## Diseño (`redisenar`)

- [ ] Respeta marca/tokens existentes (`index.css`)
- [ ] Sin cards/hero overlays/genéricos prohibidos por reglas de diseño del usuario
- [ ] Responsive desktop + mobile verificado al menos por estructura CSS
