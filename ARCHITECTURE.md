# Arquitectura del Proyecto Kayro

> Documentación de la arquitectura actual del sistema Kayro  
> **Última actualización:** Marzo 2026

## Tabla de Contenidos

1. [Visión General del Workspace](#1-visión-general-del-workspace)
2. [Arquitectura del Frontend](#2-arquitectura-del-frontend)
3. [Arquitectura del Backend](#3-arquitectura-del-backend)
4. [Diagramas de Arquitectura](#4-diagramas-de-arquitectura)
5. [Flujos de Datos Principales](#5-flujos-de-datos-principales)
6. [Patrones y Principios de Diseño](#6-patrones-y-principios-de-diseño)
7. [Guías de Desarrollo](#7-guías-de-desarrollo)
8. [Variables de Entorno](#8-variables-de-entorno)
9. [Próximos Pasos y Mejoras Recomendadas](#9-próximos-pasos-y-mejoras-recomendadas)
10. [Recursos y Referencias](#10-recursos-y-referencias)

---

## 1. Visión General del Workspace

Kayro es una aplicación de red / membresía con autenticación JWT, perfiles, red de referidos (MLM closure) y paneles de usuario/admin. El repositorio contiene **dos aplicaciones independientes** (no hay monorepo pnpm ni paquete `contracts` compartido):

```
kayro/
├── frontend/          # SPA React + Vite + TypeScript
├── backend/           # API REST Spring Boot + JPA
├── docker-compose.yml # Orquestación de despliegue
└── ARCHITECTURE.md
```

### Stack Tecnológico Principal

| Componente | Tecnología | Versión / notas |
|------------|------------|-----------------|
| **Frontend** | React + Vite + TypeScript | React 19, Vite 6, TS 6 |
| **Estado UI** | Redux Toolkit | 2.x |
| **Estilos** | Tailwind CSS | 4.x |
| **HTTP cliente** | Axios | vía `ApiBase` |
| **Backend** | Spring Boot | 4.1.2 |
| **Lenguaje backend** | Java | 19 |
| **Persistencia** | Spring Data JPA + Hibernate | `ddl-auto=update` |
| **Base de datos** | PostgreSQL | JDBC |
| **Seguridad** | Spring Security + JWT (jjwt 0.11.5) | sesión stateless |
| **Validación** | `spring-boot-starter-validation` | Bean Validation |
| **Docs API** | springdoc OpenAPI | 2.5.0 |
| **Email** | SendGrid | 4.10.2 |
| **Realtime** | Spring WebSocket (STOMP + SockJS) | endpoint `/ws` |
| **Build backend** | Maven Wrapper (`mvnw`) | |
| **Deploy** | Docker Compose | backend `:8080`, frontend nginx `:80/:443` |

### Diferencias clave respecto a un stack Node/Express

| Concepto | Stack Node típico (doc anterior) | Kayro actual (Java) |
|----------|----------------------------------|---------------------|
| Runtime API | Node + Express | JVM + Spring Boot |
| ORM | Prisma | JPA / Hibernate |
| DI | Manual / factories | Contenedor Spring (`@Service`, `@RestController`, constructors) |
| Seguridad | Middleware Express + JWT | `SecurityFilterChain` + `JwtAuthenticationFilter` |
| Contratos FE/BE | `@tana/contracts` + Zod | DTOs Java + DTOs TypeScript locales |
| Workspace | pnpm workspaces | Carpetas `frontend/` y `backend/` independientes |
| Auth tokens | Access + Refresh | Un solo JWT Bearer (`JwtHelper`) |
| Errores | Middleware Express | `@RestControllerAdvice` + `AppException` |

### Scripts / comandos principales

```bash
# Frontend
cd frontend
npm run dev          # Vite en desarrollo
npm run build        # tsc -b && vite build
npm run preview

# Backend
cd backend
./mvnw spring-boot:run
./mvnw package

# Stack completo (producción / VPS)
docker compose up -d --build
```

---

## 2. Arquitectura del Frontend

### 2.1 Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | 19.3.x | UI |
| TypeScript | ~6.0 | Tipado |
| Vite | 6.4.x | Dev server y build |
| Redux Toolkit | 2.15.x | Estado global |
| React Router | 7.18.x | Enrutamiento |
| Tailwind CSS | 4.3.x | Estilos (`@tailwindcss/vite`) |
| Axios | 1.21.x | Cliente HTTP |
| React Compiler | babel-plugin-react-compiler 1.0 | Optimización |

### 2.2 Estructura de Carpetas

```
frontend/src/
├── app/
│   └── api/                    # ApiBase, tipos de respuesta HTTP
├── assets/                     # Branding e imágenes
├── components/
│   ├── ApiErrorToast.tsx
│   └── nav/                    # header, footer, sidebars
├── features/
│   ├── admin/                  # pantallas admin (usuarios, pagos)
│   ├── financiera/paquetes/    # licencias / paquetes
│   ├── home/                   # home presentation
│   └── identidad/
│       ├── auth/
│       │   ├── application/usecase/   # login, register (thunks)
│       │   ├── domain/                # DTOs de auth
│       │   ├── infrastructure/        # authApi, token storage, jwtRole
│       │   ├── presentation/          # screens, forms, hooks
│       │   └── store/                 # auth.slice
│       ├── perfil/
│       ├── red/
│       └── usuario/
├── layout/                     # layoutAdmin, layoutUsuario
├── pages/auth/                 # landing
├── store/                      # configureStore
├── routes.ts                   # constantes de rutas
├── App.tsx
├── main.tsx
└── index.css                   # tokens de marca Kayro
```

Cada feature de identidad sigue **capas**:

| Capa | Carpeta | Responsabilidad |
|------|---------|-----------------|
| **Domain** | `domain/` | Tipos y DTOs del feature |
| **Application** | `application/` | Use cases / queries (thunks async) |
| **Infrastructure** | `infrastructure/` | Llamadas HTTP (`*Api.ts`), mappers, storage |
| **Presentation** | `presentation/` | Screens, forms, hooks |
| **Store** | `store/` | Slice Redux del feature |

### 2.3 Gestión de Estado (Redux Toolkit)

```typescript
// store/index.ts
export const store = configureStore({
  reducer: {
    auth: authReducer,
    perfil: perfilReducer,
    red: redReducer,
    usuario: usuarioReducer,
  },
})

apiBase.setStore(store) // el cliente HTTP lee el token desde Redux
```

Patrón habitual:

1. **Slice** → estado + reducers (`logout`, `clearAuthFeedback`, …)
2. **Use case / query** → `createAsyncThunk` que llama a `*Api`
3. **Hook** (`useAuth`, `usePerfil`, `useRed`, `useUsuarios`) → API para la UI

### 2.4 Routing

Rutas definidas en `routes.ts` y cableadas en `App.tsx`:

| Área | Rutas |
|------|-------|
| Pública | `/`, `/login`, `/register`, `/forgot-password`, `/:inviterUsername` (registro con patrocinador) |
| Usuario | `/usuario/perfil`, `/usuario/red`, `/usuario/licencias` |
| Admin | `/admin/usuarios`, `/admin/pagos` (requiere `ROLE_ADMINISTRADOR`) |

Tras autenticarse, `AuthScreen` redirige según el rol decodificado del JWT:

- `ROLE_ADMINISTRADOR` → `/admin/usuarios`
- resto → `/usuario/perfil`

### 2.5 Estilos y marca

Tokens en `index.css`:

```css
:root {
  --primario: #00B140;
  --secundario: #006400;
  --terciario: #7ED957;
  --cuaternario: #00A884;
  --quinario: #003D33;
  --background: #FFFFFF;
  --surface: #F2F4F7;
  --premium: #D4AF37;
  --error: #E53935;
  --gradient-primary: linear-gradient(100deg, #00B140, #006400);
}
```

### 2.6 Cliente HTTP (`ApiBase`)

- Base URL: `import.meta.env.VITE_API_BASE_URL` o `http://localhost:8080/api`
- Adjunta `Authorization: Bearer <token>` (Redux → fallback storage)
- Interpreta envelope `{ success, data, message, codeError }`
- Emite evento `api:error` para toasts
- En **401** limpia sesión y dispara `logout`

### 2.7 Autenticación en frontend

1. `loginUser` / `registerUser` → `POST /auth/login` o `/auth/registro`
2. Respuesta `JwtResponse` (`token`, `id`, `email`)
3. Token en storage + slice `auth`
4. Rol leído del JWT (`jwtRole.ts`) para navegación admin/usuario
5. Requests posteriores autenticados vía interceptor

No hay flujo de refresh token en el cliente actual: un 401 cierra sesión.

---

## 3. Arquitectura del Backend

### 3.1 Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Spring Boot | 4.1.2 | Framework |
| Java | 19 | Lenguaje |
| Spring Web | starter-web | REST |
| Spring Data JPA | starter-data-jpa | Persistencia |
| PostgreSQL JDBC | runtime | BD |
| Spring Security | starter-security | AuthN/AuthZ |
| jjwt | 0.11.5 | JWT HS256 |
| Lombok | 1.18.30 | Boilerplate |
| Validation | starter-validation | Validación |
| WebFlux | starter-webflux | WebClient HTTP |
| WebSocket | starter-websocket | STOMP |
| SendGrid | 4.10.2 | Email |
| springdoc | 2.5.0 | OpenAPI UI |
| Jackson | JSR-310 | JSON / fechas |

### 3.2 Estructura de Paquetes

El código vive bajo `com.kayro`. La capa de aplicación está en el paquete **`aplication`** (nombre actual del código).

```
backend/src/main/java/com/kayro/
├── KayroApplication.java
├── aplication/identidad/           # Capa de aplicación + presentación HTTP
│   ├── controller/                 # AuthController, UsuarioController
│   ├── dto/                        # AuthRequest, JwtResponse, UsuarioDto, PerfilDto
│   ├── error/                      # AuthErrors, AuthSucces
│   ├── mapper/                     # UsuarioMapper, PerfilMapper
│   ├── query/                      # GetAllUsuariosQuery, GetRedQuery, …
│   ├── shared/dto/                 # FiltroDto
│   └── usecase/                    # Login, Register, EditarPerfil, …
├── domain/identidad/               # Dominio + persistencia JPA
│   ├── auth/                       # AuthService (UserDetailsService)
│   ├── perfil/                     # Perfil entity, repository, service
│   ├── red/                        # RelacionRed, RedRepository, RedService
│   └── usuario/                    # Usuario, repository, service, enums, specs
├── config/                         # SecurityConfig, WebSocketConfig
├── helpers/                        # JwtHelper, ApiResponseWrapper, FileStorageService
├── middleware/                     # AppError, AppException, GlobalExceptionHandler
└── security/                       # JwtAuthenticationFilter
```

### 3.3 Capas (adaptación Clean Architecture en Spring)

#### Domain (`com.kayro.domain`)

- Entidades JPA (`@Entity`) y enums de negocio
- Repositorios Spring Data (`JpaRepository` / `JpaSpecificationExecutor`)
- Servicios de dominio (`@Service`) que encapsulan reglas sobre repositorios

**Aggregate principal: `Usuario`**

- Implementa `UserDetails` (integra el modelo de dominio con Spring Security)
- Campos: `username`, `email`, `password`, `rol`, `rango`, `visible`, `fechaRegistro`
- Relaciones:
  - `OneToOne` → `Perfil`
  - `ManyToOne` → `patrocinador` (usuario padre)
  - `OneToMany` → `referidosDirectos`
- Authorities: `ROLE_<Rol>` (`ROLE_USUARIO`, `ROLE_ADMINISTRADOR`)

**`Perfil`**: datos personales (nombre, apellidos, teléfono, país, lada, foto).

**Red (closure table)** vía `RelacionRed` / `RelacionRedId`:

- Relación ancestro–descendiente con `profundidad`
- Al registrar: relación propia (`profundidad = 0`) + copia de ancestros del patrocinador (+1)
- Consultas de red hasta profundidad 7

#### Application (`com.kayro.aplication`)

- **Use cases** (`@Service`): comandos que mutan estado (`LoginUseCase`, `RegisterUseCase`, `EditarPerfilUseCase`, …)
- **Queries**: lecturas (`GetAllUsuariosQuery`, `GetRedQuery`, …)
- **DTOs + Mappers**: contrato HTTP ↔ dominio
- **Controllers** (`@RestController`): adaptadores HTTP delgados

Separación estilo CQRS ligera: writes en `usecase/`, reads en `query/`.

#### Cross-cutting

| Pieza | Rol |
|-------|-----|
| `SecurityConfig` | CORS, CSRF off, sesión STATELESS, rutas públicas, filtro JWT |
| `JwtAuthenticationFilter` | Bearer → `SecurityContext` |
| `JwtHelper` | emitir / validar JWT (claim `rol`, subject = username) |
| `GlobalExceptionHandler` | `AppException` → `ApiResponseWrapper` con status tipado |
| `ApiResponseWrapper<T>` | envelope uniforme `{ success, data, message, codeError }` |
| `WebSocketConfig` | broker `/topic`, app prefix `/app`, endpoint `/ws` |

### 3.4 Endpoints actuales (Identidad)

| Método | Ruta | Auth | Caso de uso / query |
|--------|------|------|---------------------|
| `POST` | `/api/auth/registro` | público | `RegisterUseCase` |
| `POST` | `/api/auth/login` | público | `LoginUseCase` |
| `PUT` | `/api/usuario/perfil` | JWT | `EditarPerfilUseCase` |
| `GET` | `/api/usuario/red/{usuarioId}` | JWT | `GetRedQuery` |
| `GET` | `/api/usuario/` | JWT | `GetAllUsuariosQuery` (+ `FiltroDto`) |

Públicos adicionales en security: `/ws/**`, `/actuator/**`.

### 3.5 Envelope de respuesta

```json
{
  "success": true,
  "data": { },
  "message": "LOGIN_EXITOSO",
  "codeError": null
}
```

Errores de negocio:

```java
throw new AppException(AuthErrors.USUARIO_YA_EXISTE);
// → GlobalExceptionHandler → success=false + HTTP status del AppError
```

### 3.6 Persistencia

- PostgreSQL vía `spring.datasource.*` (variables `DB_URL`, `DB_USER_NAME`, `DB_PASSWORD`)
- Hibernate `ddl-auto=update` (esquema evoluciona con entidades; no hay Flyway/Liquibase aún)
- Batch JDBC configurado (`hibernate.jdbc.batch_size=25`)
- Índices en `usuarios.email` y `usuarios.username`

### 3.7 Seguridad

```
Request
  → CorsConfigurationSource
  → JwtAuthenticationFilter (Bearer)
  → SecurityFilterChain (authorizeHttpRequests)
  → Controller → UseCase/Query → Domain Service → Repository → PostgreSQL
```

- Password: `BCryptPasswordEncoder`
- Login: `AuthenticationManager` + `DaoAuthenticationProvider` backed by `AuthService`
- JWT: HS256, expiración `jwt.expiration` (default 1 día), secret Base64 en `jwt.secret`
- Method security habilitado (`@EnableMethodSecurity`)

---

## 4. Diagramas de Arquitectura

### 4.1 Vista de contenedores

```text
┌──────────────┐     HTTPS/JSON      ┌─────────────────────┐
│   Browser    │ ──────────────────► │  frontend (nginx)   │
│   React SPA  │ ◄────────────────── │  Vite build estático│
└──────────────┘                     └──────────┬──────────┘
                                                │ /api proxy o VITE_API_BASE_URL
                                                ▼
                                     ┌─────────────────────┐
                                     │ backend Spring Boot │
                                     │   :8080  /api/**    │
                                     └──────────┬──────────┘
                                                │ JDBC
                                                ▼
                                     ┌─────────────────────┐
                                     │    PostgreSQL       │
                                     └─────────────────────┘
```

### 4.2 Capas backend

```text
┌────────────────────────────────────────────┐
│ Controllers (aplication.*.controller)      │
├────────────────────────────────────────────┤
│ UseCases / Queries / Mappers / DTOs        │
├────────────────────────────────────────────┤
│ Domain Services + Entities + Repositories  │
├────────────────────────────────────────────┤
│ JPA / Hibernate → PostgreSQL               │
└────────────────────────────────────────────┘
         ▲
         │ JwtAuthenticationFilter + SecurityConfig
```

### 4.3 Capas frontend (feature)

```text
Screen / Hook (presentation)
        │
        ▼
Thunk use case / query (application)
        │
        ▼
*Api + mapper (infrastructure) ──► ApiBase (Axios) ──► Backend
        │
        ▼
Redux slice (store)
```

### 4.4 Modelo de red de referidos

```text
Patrocinador (A)
   │
   ├── RelacionRed(A→A, profundidad 0)
   │
   └── Nuevo usuario (B)
         ├── RelacionRed(B→B, 0)
         └── RelacionRed(A→B, profundidad_ancestro + 1)
               (+ mismos ancestros de A, profundidad + 1)
```

---

## 5. Flujos de Datos Principales

### 5.1 Registro

1. Frontend `registerUser` → `POST /api/auth/registro` (`AuthRequest`: username, email, password, perfil, patrocinador opcional)
2. `RegisterUseCase`:
   - Valida email/username únicos
   - Resuelve patrocinador por username si viene
   - Crea `Perfil` + `Usuario` (password BCrypt, rol/rango iniciales)
   - Persiste y construye closure de red (`CrearRelacionPropia`, `registrarAncestros`)
   - Emite JWT
3. Frontend guarda token/sesión y navega por rol

### 5.2 Login

1. `POST /api/auth/login` con username + password
2. `LoginUseCase` autentica con `AuthenticationManager`
3. Genera JWT (`JwtHelper.generateToken`)
4. Devuelve `JwtResponse { token, id, email }`

### 5.3 Request autenticado

1. Axios añade `Authorization: Bearer …`
2. `JwtAuthenticationFilter` carga `UserDetails` y setea `SecurityContext`
3. Controller ejecuta use case/query
4. Respuesta envuelta en `ApiResponseWrapper`

### 5.4 Consulta de red

1. `GET /api/usuario/red/{usuarioId}`
2. `GetRedQuery` → `RedService.findByAncestroId` (profundidades 1–7)
3. Mapeo a `List<UsuarioDto>`

---

## 6. Patrones y Principios de Diseño

| Patrón / principio | Cómo se aplica en Kayro |
|--------------------|-------------------------|
| **Clean Architecture (pragmática)** | Separación domain / application / HTTP; en Java el dominio usa JPA (no es dominio 100% puro) |
| **DDD (ligero)** | Bounded context `identidad` con agregados Usuario, Perfil, RelacionRed |
| **CQRS ligero** | `usecase/` vs `query/` |
| **Repository** | Interfaces Spring Data sobre entidades |
| **Use Case / Application Service** | Clases `*UseCase` orquestan dominio + seguridad |
| **DTO + Mapper** | Evitan filtrar entidades JPA al cliente |
| **Dependency Injection** | Constructor injection + Lombok `@AllArgsConstructor` |
| **Filter Chain** | JWT como filtro Spring Security |
| **Result Envelope** | `ApiResponseWrapper` unifica success/error |
| **Specification** | `UsuarioSpecification` + `FiltroDto` para listados |
| **Feature-Sliced Frontend** | Features por dominio con capas internas |

### SOLID (lectura práctica)

- **S**: Controllers delgados; lógica en use cases/services
- **O**: Nuevos use cases/queries sin tocar el filtro JWT
- **L/I**: `AppError` tipa códigos de error; repositorios acotados por entidad
- **D**: Controllers dependen de abstracciones Spring-managed (`LoginUseCase`, queries), no de SQL directo

---

## 7. Guías de Desarrollo

### 7.1 Agregar un feature en el frontend

1. Crear carpeta `features/<contexto>/<feature>/` con `domain`, `application`, `infrastructure`, `presentation`, `store` según necesidad
2. Definir DTOs TypeScript alineados al contrato del backend
3. Implementar `*Api.ts` usando `api` / `apiBase`
4. Exponer thunks (`createAsyncThunk`) y slice
5. Registrar reducer en `store/index.ts`
6. Crear hook + screen
7. Añadir ruta en `App.tsx` / `routes.ts`

### 7.2 Agregar un feature en el backend (Java)

1. **Domain**: entidad JPA + `Repository` + `Service` bajo `domain/<contexto>/`
2. **Application**:
   - DTO(s) en `aplication/<contexto>/dto`
   - Mapper
   - `*UseCase` o `*Query` anotados `@Service`
3. **Controller** `@RestController` + `@RequestMapping("/api/...")`
4. Si es público, whitelist en `SecurityConfig`
5. Errores tipados implementando `AppError` + `throw new AppException(...)`
6. Verificar envelope con `ApiResponseWrapper`

Ejemplo mínimo de controller:

```java
@RestController
@RequestMapping("/api/ejemplo")
@AllArgsConstructor
public class EjemploController {
    private final CrearEjemploUseCase crearEjemploUseCase;

    @PostMapping
    public ResponseEntity<ApiResponseWrapper<EjemploDto>> crear(@RequestBody EjemploDto body) {
        EjemploDto data = crearEjemploUseCase.execute(body);
        return ResponseEntity.ok(new ApiResponseWrapper<>(true, data, "OK", null));
    }
}
```

### 7.3 Convenciones

- Paquete de aplicación actual: `com.kayro.aplication` (mantener consistencia hasta un rename coordinado)
- Prefijo API: `/api`
- Roles en JWT/security: `ROLE_USUARIO`, `ROLE_ADMINISTRADOR`
- Frontend no comparte schemas Zod con backend: duplicar DTOs de forma consciente y mantenerlos sincronizados

---

## 8. Variables de Entorno

### Backend (`application.properties` + entorno)

| Variable | Uso |
|----------|-----|
| `DB_URL` | JDBC URL PostgreSQL |
| `DB_USER_NAME` | Usuario BD |
| `DB_PASSWORD` | Password BD |
| `jwt.secret` | Secreto Base64 HS256 |
| `jwt.expiration` | Expiración JWT (ms) |
| `SENDGRID_API_KEY` | Email |
| `SENDGRID_FROM_EMAIL` / `SENDGRID_FROM_NAME` | Remitente |
| `APP_MASTER_PASSWORD` | Password maestra de app |

### Frontend

| Variable | Uso |
|----------|-----|
| `VITE_API_BASE_URL` | Base del API (Compose build-arg → `https://kayro.tech/api`) |

### Docker Compose

- Expone backend `8080` y frontend `80/443`
- Frontend monta `nginx.conf` y certificados Let's Encrypt
- Red bridge `main_network`

---

## 9. Próximos Pasos y Mejoras Recomendadas

1. **Migraciones versionadas** (Flyway/Liquibase) en lugar de solo `ddl-auto=update`
2. **Refresh tokens** o rotación si se requiere sesiones largas sin re-login
3. **Renombrar** `aplication` → `application` cuando se pueda coordinar el refactor
4. **Contrato FE/BE** explícito (OpenAPI generado → tipos TS) para reducir drift de DTOs
5. **RBAC fino** con `@PreAuthorize` en endpoints admin
6. Completar módulos `financiera` / pagos end-to-end en backend
7. Tests de integración para registro+red y security filter
8. No commitear secretos reales en Compose/properties de ejemplo

---

## 10. Recursos y Referencias

- [Spring Boot Reference](https://docs.spring.io/spring-boot/docs/current/reference/html/)
- [Spring Security](https://docs.spring.io/spring-security/reference/)
- [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/)
- [jjwt](https://github.com/jwtk/jjwt)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- Clean Architecture — Robert C. Martin
- Domain-Driven Design — Eric Evans / Fowler (bounded contexts, aggregates)
- CQRS — Martin Fowler (separación commands/queries)

---

*Este documento describe la arquitectura **tal como está implementada** en el repositorio Kayro (React + Spring Boot). Si el código y este archivo divergen, prevalece el código y se debe actualizar la documentación.*
