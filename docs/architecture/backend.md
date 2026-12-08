# Arquitectura — Backend

Stack: **Spring Boot + Java 19 + JPA + PostgreSQL + Spring Security**.  
Paquete raíz: `com.kayro`. La capa de aplicación vive en el paquete **`aplication`** (nombre actual del código).

## Capas / paquetes

```text
backend/src/main/java/com/kayro/
├── KayroApplication.java
├── aplication/identidad/       # Controllers, DTOs, mappers, queries, use cases
│   ├── controller/
│   ├── dto/
│   ├── error/
│   ├── mapper/
│   ├── query/
│   ├── shared/dto/
│   └── usecase/
├── domain/identidad/           # Entities JPA, repos, services, enums, specs
│   ├── auth/
│   ├── perfil/
│   ├── red/
│   └── usuario/
├── config/                     # SecurityConfig, WebSocketConfig
├── helpers/                    # JwtHelper, ApiResponseWrapper, FileStorageService
├── middleware/                 # AppError, AppException, GlobalExceptionHandler
└── security/                   # JwtAuthenticationFilter
```

| Capa | Responsabilidad |
|------|-----------------|
| **Domain** | Entidades JPA, enums, `*Repository`, `*Service`, specs |
| **Application** | `*UseCase`, `*Query`, DTOs, mappers, controllers HTTP |
| **Cross-cutting** | Security, JWT filter, envelope, excepciones globales |

## Contexto actual: Identidad

| Pieza | Ubicación |
|-------|-----------|
| Auth | `AuthController`, `LoginUseCase`, `RegisterUseCase`, `AuthService` |
| Usuario / perfil | `UsuarioController`, `EditarPerfilUseCase`, `Usuario` + `Perfil` |
| Red | `GetRedQuery`, `RelacionRed`, `RedService` |
| Listado | `GetAllUsuariosQuery` + `FiltroDto` / `UsuarioSpecification` |

## Endpoints (`/api`)

| Método | Path | Auth | Caso |
|--------|------|------|------|
| POST | `/api/auth/registro` | público | `RegisterUseCase` |
| POST | `/api/auth/login` | público | `LoginUseCase` |
| GET | `/api/usuario/me` | JWT | `GetUsuarioActualQuery` |
| PUT | `/api/usuario/perfil` | JWT | `EditarPerfilUseCase` |
| GET | `/api/usuario/red/{usuarioId}` | JWT | `GetRedQuery` |
| GET | `/api/usuario/` | JWT | `GetAllUsuariosQuery` |
| GET | `/api/historial/mis-transacciones` | JWT | `GetHistorialTransaccionesByCurrentUserQuery` |

El historial acepta `fechaInicio` y `fechaFin` (`yyyy-MM-dd`, inclusivas), `concepto` (enum `ConceptoTransaccion`), `pagina` (base 0) y `tamanio` (máximo 100). El usuario se determina desde `AuthService`; no se acepta un identificador de usuario en parámetros.

Públicos adicionales en security: `/ws/**`, `/actuator/**`.

## Respuesta HTTP estándar

```json
{
  "success": true,
  "data": {},
  "message": "LOGIN_EXITOSO",
  "codeError": null
}
```

Errores de negocio: `throw new AppException(AppError)` → `GlobalExceptionHandler` → envelope con status tipado.

## Auth

- Un solo JWT Bearer (`JwtHelper`, HS256); **sin refresh token** en el código actual
- Password: `BCryptPasswordEncoder`
- Roles: `ROLE_USUARIO`, `ROLE_ADMINISTRADOR` (authorities `ROLE_<Rol>`)
- Filtro: `JwtAuthenticationFilter` + `SecurityConfig` (STATELESS)

## Checklist al agregar feature backend

1. Domain: entidad + repository + service bajo `domain/<contexto>/`
2. Application: DTO(s) + mapper + `*UseCase` / `*Query` bajo `aplication/<contexto>/`
3. Controller `@RestController` + `@RequestMapping("/api/...")`
4. Whitelist en `SecurityConfig` si es público
5. Errores tipados (`AppError` + `AppException`)
6. Responder con `ApiResponseWrapper`
7. Alinear DTO TypeScript del frontend (no hay paquete compartido)
8. Actualizar [schema.md](../database/schema.md) si cambian entidades/relaciones

## Convenciones

- Mantener el paquete `aplication` hasta un rename coordinado
- Prefijo API: `/api`
- Controllers delgados; lógica en use cases / domain services
- No exponer entidades JPA al cliente (usar DTO + mapper)
- Validación: Bean Validation (`starter-validation`) en DTOs cuando aplique

Playbook: [desarrollo-backend](../agents/commands/desarrollo-backend.md)
