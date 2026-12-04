# Negocio — Visión

## Qué es Kayro

Aplicación web de **membresía / red**: autenticación, perfiles, red de referidos (MLM closure) y paneles de usuario y administrador. Evolución prevista hacia módulos financieros (paquetes/licencias, pagos).

## Módulo actual: Identidad

| Capacidad | Estado |
|-----------|--------|
| Registro / login JWT | Implementado |
| Registro con patrocinador (`/:inviterUsername`) | Implementado |
| Edición de perfil (+ imagen) | Implementado (use cases presentes) |
| Consulta de red (profundidad 1–7) | Implementado |
| Listado de usuarios (filtros/specs) | Implementado |
| Refresh token | No (un solo JWT Bearer) |
| Recuperación de contraseña | UI parcial; flujo completo pendiente |
| RBAC fino (`@PreAuthorize`) | Parcial (gestión de solicitudes de compra restringida a administradores) |
| Solicitudes de compra de paquetes | Backend: crear, consultar, aprobar/rechazar y activar paquete |
| Pagos end-to-end | Pendiente |

## Módulos previstos

Priorizar según necesidad real del producto:

- Financiera: paquetes/licencias, pagos, panel admin de pagos
- Notificaciones / realtime (WebSocket ya cableado en backend)
- Endurecimiento de sesión (refresh tokens) y migraciones versionadas

## Reglas de producto para agentes

1. No inventar entidades de negocio fuera del alcance pedido.
2. Toda feature nueva debe mapearse a un **contexto de dominio** claro (`identidad`, `financiera`, …).
3. Validaciones de negocio viven en use cases / domain services, no en controllers ni componentes UI.
4. Cambios de API deben actualizar DTOs Java **y** tipos TypeScript del frontend en el mismo cambio (o declarar breaking).
5. Respetar el modelo de red documentado en [red-referidos.md](./red-referidos.md).
