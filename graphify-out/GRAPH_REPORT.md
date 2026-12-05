# Graph Report - kayro  (2026-12-04)

## Corpus Check
- 177 files · ~34,951 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 6, .properties 2, .cmd 1)

## Summary
- 1326 nodes · 2787 edges · 166 communities (57 shown, 109 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75fa300e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend Auth UI
- API Client Base
- Frontend Dependencies
- Kayro Brand Assets
- Architecture Concepts
- ApiResponseWrapper
- AuthScreen.tsx
- solicitudCompraPaqueteAdminApi.ts
- Usuario.java
- Spring Security Config
- Usuario Controller API
- UsuarioService.java
- lombok.Data
- SolicitudCompraPaqueteController.java
- useSolicitudCompraPaquete.ts
- TS Node Compiler Options
- JwtAuthenticationFilter.java
- TipoPaquete
- JWT Auth Filter
- lombok.NoArgsConstructor
- FileStorageService.java
- Favicon Brand Mark
- Social Icon Sprite
- RelacionRed
- Frontend README Tooling
- Maven Wrapper Script
- environment
- AppError
- with
- Hero Visual Asset
- KycFile
- react
- lombok.AllArgsConstructor
- SolicitudCompraPaqueteDto
- Vite React Plugins
- TipoRango Enum
- Spring Boot Entry
- FiltroDto
- TSConfig Project Refs
- Red Depth Query
- Change Password UseCase
- Register Referral UseCase
- Update Profile Image
- Perfil Service
- Maven Kayro Module
- admin copy/presentation/screens/ConfimacionCompra.tsx
- Architecture Decision Records (ADR)
- App.tsx
- Checklist
- Arquitectura — Backend
- Arquitectura — Frontend
- AGENTS.md — Kayro
- SolicitudCompraPaquete
- Comando: `desarrollo-backend`
- Comando: `desarrollo-frontend`
- Comando: `testing`
- Negocio — Red de referidos
- GlobalExceptionHandler.java
- vite.svg
- LoginUseCase.java
- AuthSucces
- Comando: `desarrollo-fullstack`
- Comando: `redisenar`
- Protocolo — Definition of Done
- Arquitectura — Visión general
- Documentación Kayro
- react.svg
- Comando: `desarrollo-dtos`
- Comando: `jpa-persistencia`
- Agente Kayro — Catálogo de comandos
- Negocio — Visión
- ladingPage.tsx
- LoginScreenProps
- AppException
- SidebarAdminProps
- ForgotPasswordScreenProps
- Base de datos — Persistencia JPA
- auditoria-seguridad
- desarrollo-backend
- desarrollo-dtos
- desarrollo-frontend
- desarrollo-fullstack
- RegisterScreenProps
- allowBuilds
- jpa-persistencia
- redisenar
- testing
- preflight.md
- SidebarUsuarioProps
- ActualizarKycFileUseCase.java
- AuthScreenProps
- Access Token
- ApiResponse
- AutenticacionMiddleware
- Axios
- Backend
- ErrorMiddleware
- Express
- HashService
- Internacionalización (i18n)
- Identidad Bounded Context
- IniciarSesionUseCase
- JWT Authentication
- JwtService
- CQRS (Martin Fowler)
- Domain-Driven Design (Martin Fowler)
- Repository Pattern (Martin Fowler)
- pnpm Workspaces
- PostgreSQL
- Prisma
- ProtectedRoute
- PublicOnlyRoute
- RBAC
- React
- Recovery Token
- Redux Toolkit
- Refresh Token
- Clean Architecture (Robert C. Martin)
- Springboot
- Tailwind CSS
- @tana/contracts
- Tana Foods
- Usuario Aggregate
- Vite
- Zod
- Babel plugin (React Compiler)
- ESLint
- eslint-plugin-react-dom
- eslint-plugin-react-x
- HMR
- Oxc
- @vitejs/plugin-react
- @vitejs/plugin-react-swc
- SWC
- tseslint.configs.recommendedTypeChecked
- tseslint.configs.strictTypeChecked
- tseslint.configs.stylisticTypeChecked
- type-aware lint rules
- index.ts
- main.tsx
- org.springframework.data.jpa.repository.JpaRepository
- UsuarioService
- Usuario

## God Nodes (most connected - your core abstractions)
1. `Usuario` - 56 edges
2. `ApiResponseWrapper` - 32 edges
3. `SolicitudCompraPaquete` - 29 edges
4. `ApiBase` - 27 edges
5. `SolicitudCompraPaqueteDto` - 25 edges
6. `AuthService` - 25 edges
7. `TipoPaquete` - 24 edges
8. `SolicitudCompraPaqueteService` - 24 edges
9. `react` - 24 edges
10. `UsuarioService` - 23 edges

## Surprising Connections (you probably didn't know these)
- `SolicitudCompraPaqueteController` --references--> `GetSolicitudesCompraPaqueteByCurrentUserQuery`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/SolicitudCompraPaqueteController.java → backend/src/main/java/com/kayro/aplication/financiero/query/GetSolicitudesCompraPaqueteByCurrentUserQuery.java
- `SolicitudCompraPaqueteController` --references--> `GetSolicitudesCompraPaqueteQuery`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/SolicitudCompraPaqueteController.java → backend/src/main/java/com/kayro/aplication/financiero/query/GetSolicitudesCompraPaqueteQuery.java
- `SolicitudCompraPaqueteController` --references--> `AprobarSolicitudCompraPaqueteUseCase`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/SolicitudCompraPaqueteController.java → backend/src/main/java/com/kayro/aplication/financiero/usecase/AprobarSolicitudCompraPaqueteUseCase.java
- `SolicitudCompraPaqueteController` --references--> `CrearSolicitudCompraPaqueteUseCase`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/SolicitudCompraPaqueteController.java → backend/src/main/java/com/kayro/aplication/financiero/usecase/CrearSolicitudCompraPaqueteUseCase.java
- `SolicitudCompraPaqueteDto` --references--> `TipoPaquete`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/dto/SolicitudCompraPaqueteDto.java → backend/src/main/java/com/kayro/domain/financiero/paquetes/enums/TipoPaquete.java

## Import Cycles
- None detected.

## Communities (166 total, 109 thin omitted)

### Community 0 - "Frontend Auth UI"
Cohesion: 0.13
Nodes (21): LoginCredentials, loginUser, RegisterCredentials, registerUser, AuthRequestDto, AuthResponseDto, AuthSessionDto, LoginRequestDto (+13 more)

### Community 1 - "API Client Base"
Cohesion: 0.08
Nodes (18): api, ApiBase, ApiErrorPayload, getApiErrorNotification(), isApiErrorPayload(), isPublicRoute(), PUBLIC_ROUTES, storage (+10 more)

### Community 2 - "Frontend Dependencies"
Cohesion: 0.05
Nodes (53): dependencies, axios@^1.21.1, qrcode.react@^4.2.0, react@^19.3.1, react-dom@^19.3.1, @reduxjs/toolkit@^2.15.0, tailwindcss@^4.3.5, @tailwindcss/vite@^4.3.5 (+45 more)

### Community 3 - "Kayro Brand Assets"
Cohesion: 0.13
Nodes (16): react-router-dom@^7.18.7, Header(), HeaderProps, AdminView, SidebarAdmin(), SidebarUsuario(), UsuarioView, views (+8 more)

### Community 4 - "Architecture Concepts"
Cohesion: 0.04
Nodes (47): 10. Recursos y Referencias, 1. Visión General del Workspace, 2.1 Stack Tecnológico, 2.2 Estructura de Carpetas, 2.3 Gestión de Estado (Redux Toolkit), 2.4 Routing, 2.5 Estilos y marca, 2.6 Cliente HTTP (`ApiBase`) (+39 more)

### Community 6 - "AuthScreen.tsx"
Cohesion: 0.23
Nodes (10): AuthLayout(), AuthLayoutProps, AuthField(), AuthFieldProps, AuthView, ForgotPasswordScreen(), LoginScreen(), RegisterScreen() (+2 more)

### Community 7 - "solicitudCompraPaqueteAdminApi.ts"
Cohesion: 0.10
Nodes (33): ObtenerSolicitudesArgs, obtenerSolicitudesCompraPaquete, aprobarSolicitudCompraPaquete, rechazarSolicitudCompraPaquete, EstadoSolicitud, PageMetadataDto, SolicitudCompraPaqueteDto, SolicitudesPageDto (+25 more)

### Community 11 - "Usuario Controller API"
Cohesion: 0.16
Nodes (14): apiBase, actualizarPerfil, ActualizarPerfilDto, PerfilDto, UsuarioPerfilDto, Perfil, PerfilFormValues, mapUsuarioDtoToPerfil() (+6 more)

### Community 13 - "lombok.Data"
Cohesion: 0.18
Nodes (9): AuthRequest, Perfil, Rol, ADMINISTRADOR, USUARIO, TipoRango, RANGO_0, RANGO_1 (+1 more)

### Community 14 - "SolicitudCompraPaqueteController.java"
Cohesion: 0.13
Nodes (8): SolicitudCompraPaqueteController, RechazarSolicitudCompraPaqueteUseCase, AuthController, UsuarioController, LoginUseCase, RegisterUseCase, KycFileController, SistemaController

### Community 15 - "useSolicitudCompraPaquete.ts"
Cohesion: 0.13
Nodes (19): obtenerMisSolicitudes, crearSolicitudCompraPaquete, ParticipationPack, participationPacks, EstadoSolicitud, SolicitudCompraPaqueteDto, SolicitudCompraPaqueteRequestDto, TipoPaquete (+11 more)

### Community 16 - "TS Node Compiler Options"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 18 - "TipoPaquete"
Cohesion: 0.08
Nodes (18): TipoPaquete, TIPO0, TIPO1, TIPO2, TIPO3, TIPO4, TIPO5, TIPO6 (+10 more)

### Community 22 - "Favicon Brand Mark"
Cohesion: 0.24
Nodes (11): alpha mask clipped to mark, blurred ellipse glow overlays, cyan accent glows (#47bfff), deep purple glow (#7e14ff), angular geometric brand mark, holographic purple-to-cyan look, lavender soft highlights (#ede6ff), site favicon (+3 more)

### Community 23 - "Social Icon Sprite"
Cohesion: 0.44
Nodes (11): Bluesky icon (#bluesky-icon), brand social media icons, Discord icon (#discord-icon), Documentation icon (#documentation-icon), near-black fill #08060d, GitHub icon (#github-icon), Social profile icon (#social-icon), purple stroke #aa3bff (+3 more)

### Community 25 - "RelacionRed"
Cohesion: 0.23
Nodes (3): RedRepository, RelacionRed, RelacionRedId

### Community 26 - "Frontend README Tooling"
Cohesion: 0.40
Nodes (9): solid black background, Kayro brand, global connectivity theme, stylized Earth globe, halftone-dot oceans, KAYRO logo / brand mark, metallic emerald-to-lime green, orbiting metallic swooshes (+1 more)

### Community 27 - "Maven Wrapper Script"
Cohesion: 0.27
Nodes (8): FiltroUsuariosDto, UsuarioDto, Usuario, mapUsuarioDto(), obtenerUsuarios(), initialState, usuarioSlice, UsuarioState

### Community 28 - "environment"
Cohesion: 0.08
Nodes (26): VITE_API_BASE_URL, build, environment, networks, ports, restart, args, context (+18 more)

### Community 29 - "AppError"
Cohesion: 0.21
Nodes (8): UsuarioErrors, USUARIO_NO_ENCONTRADO, KycFileErrors, DOCUMENTO_NO_ENCONTRADO, DOCUMENTOS_NO_ENCONTRADOS, AppError, GenericErrors, INTERNAL_ERROR

### Community 30 - "with"
Cohesion: 0.12
Nodes (16): runs-on, steps, jobs, deploy, name, on, push, branches (+8 more)

### Community 31 - "Hero Visual Asset"
Cohesion: 0.44
Nodes (8): Solid black background, Dashed vertical connecting lines, Hero visual, Isometric stacked platforms, Layer stack platform motif, Purple crystalline glow, Solid glowing bottom slab, Wireframe top layer

### Community 32 - "KycFile"
Cohesion: 0.14
Nodes (12): KycFileDto, KycFileMapper, EstadoKyc, APROBADO, PENDIENTE, RECHAZADO, TipoKycFile, COMPROBANTE_DOMICILIO (+4 more)

### Community 33 - "react"
Cohesion: 0.23
Nodes (11): react-redux@^9.3.1, UsuariosScreen(), UsuariosScreen(), obtenerRed, useRed(), niveles, RedScreen(), obtenerUsuarios (+3 more)

### Community 34 - "lombok.AllArgsConstructor"
Cohesion: 0.26
Nodes (9): CrearSolicitudCompraPaqueteUseCase, GetRedQuery, FindKycFileByCurrentUser, FindKycFileByEstado, UploadFIleUseCase, AuthService, RedService, KycService (+1 more)

### Community 35 - "SolicitudCompraPaqueteDto"
Cohesion: 0.15
Nodes (9): SolicitudCompraPaqueteDto, SolicitudCompraPaqueteMapper, GetSolicitudesCompraPaqueteByCurrentUserQuery, GetSolicitudesCompraPaqueteQuery, SolicitudCompraPaqueteErrors, SOLICITUD_NO_ENCONTRADA, SOLICITUD_NO_PENDIENTE, SolicitudCompraPaqueteRepository (+1 more)

### Community 36 - "Vite React Plugins"
Cohesion: 0.20
Nodes (9): Acceso | Kayro, Kayro, lang=es, /src/main.tsx, div#root, theme-color #102b49, Expanding the ESLint configuration, React Compiler (+1 more)

### Community 53 - "admin copy/presentation/screens/ConfimacionCompra.tsx"
Cohesion: 0.15
Nodes (11): ConfimacionCompra(), demoPayments, formatDate(), PageSize, PaymentRequest, PaymentStatus, PaymentStatusFilter, PaymentTypeFilter (+3 more)

### Community 54 - "Architecture Decision Records (ADR)"
Cohesion: 0.20
Nodes (10): ADR-001 — Dos apps independientes (sin monorepo contracts), ADR-002 — Clean Architecture pragmática en Spring, ADR-003 — Features por capas en frontend, ADR-004 — Frontera API = DTOs duales (+ OpenAPI futuro), ADR-005 — CQRS ligero, ADR-006 — Auth JWT Bearer único, ADR-007 — Red como closure table, ADR-008 — Persistencia Hibernate ddl-auto (transitorio) (+2 more)

### Community 55 - "App.tsx"
Cohesion: 0.27
Nodes (9): App(), AppRoutes(), handleLogout(), AuthenticationRoute(), AuthView, clearStoredAuthToken(), AuthScreen(), navigate() (+1 more)

### Community 57 - "Checklist"
Cohesion: 0.22
Nodes (9): Auth / sesión, Checklist, Comando: `auditoria-seguridad`, Config / secretos, Frontend, Lecturas previas, Procedimiento, Salida (+1 more)

### Community 58 - "Arquitectura — Backend"
Cohesion: 0.25
Nodes (8): Arquitectura — Backend, Auth, Capas / paquetes, Checklist al agregar feature backend, Contexto actual: Identidad, Convenciones, Endpoints (`/api`), Respuesta HTTP estándar

### Community 59 - "Arquitectura — Frontend"
Cohesion: 0.25
Nodes (8): Arquitectura — Frontend, Auth / routing, Capas por feature, Checklist al agregar feature frontend, Estado global, Estilos y marca, Estructura, Flujo de datos

### Community 60 - "AGENTS.md — Kayro"
Cohesion: 0.29
Nodes (6): AGENTS.md — Kayro, Arranque, Comandos, Fuentes de verdad, Reglas duras, Stack real (no usar el stack Node/Express legacy)

### Community 61 - "SolicitudCompraPaquete"
Cohesion: 0.25
Nodes (4): SolicitudCompraPaqueteRequest, AprobarSolicitudCompraPaqueteUseCase, SolicitudCompraPaquete, AprobarSolicitudCompraPaqueteUseCaseTest

### Community 62 - "Comando: `desarrollo-backend`"
Cohesion: 0.29
Nodes (7): Comando: `desarrollo-backend`, Lecturas previas, Orden de implementación (obligatorio), Plantilla, Reglas duras, Salida, Verificación

### Community 63 - "Comando: `desarrollo-frontend`"
Cohesion: 0.29
Nodes (7): Comando: `desarrollo-frontend`, Flujo de datos obligatorio, Lecturas previas, Orden de implementación, Reglas UI, Salida, Verificación

### Community 64 - "Comando: `testing`"
Cohesion: 0.29
Nodes (6): Comando: `testing`, Estado del repo, Prioridad de cobertura, Procedimiento, Salida, Verificación

### Community 65 - "Negocio — Red de referidos"
Cohesion: 0.29
Nodes (7): Conceptos, Consulta, Fuera de alcance actual, Implicaciones técnicas, Negocio — Red de referidos, Objetivo, Reglas al registrar

### Community 67 - "vite.svg"
Cohesion: 0.42
Nodes (9): Blurred gradient ellipses, Vite brand, Cyan glow accents (#00c2ff), Dark-mode aware parenthesis fill, Lilac soft highlights (#eee6ff), Vite logo, Flanking parentheses, Purple brand fill (#9135ff / #8900ff) (+1 more)

### Community 68 - "LoginUseCase.java"
Cohesion: 0.25
Nodes (6): AuthErrors, CREDENCIALES_INVALIDAS, EMAIL_Y_PASSWORD_REQUERIDOS, USUARIO_CORREO_YA_EXISTE, USUARIO_NO_ENCONTRADO, USUARIO_YA_EXISTE

### Community 69 - "AuthSucces"
Cohesion: 0.25
Nodes (7): AuthSucces, LOGIN_EXITOSO, OPERACION_EXITOSA, PERFIL_COMPLETADO, REGISTRO_EXITOSO, USUARIO_ACTUALIZADO, USUARIO_ELIMINADO

### Community 70 - "Comando: `desarrollo-fullstack`"
Cohesion: 0.33
Nodes (6): Anti-patrones, Comando: `desarrollo-fullstack`, Criterios de sincronización, Lecturas previas, Pipeline (no reordenar), Salida

### Community 71 - "Comando: `redisenar`"
Cohesion: 0.29
Nodes (6): Comando: `redisenar`, Ejemplo, Entrada esperada del usuario, Lecturas previas, Procedimiento, Salida

### Community 72 - "Protocolo — Definition of Done"
Cohesion: 0.33
Nodes (6): Backend, Diseño (`redisenar`), Frontend, Fullstack / DTOs, General, Protocolo — Definition of Done

### Community 73 - "Arquitectura — Visión general"
Cohesion: 0.33
Nodes (6): Arquitectura — Visión general, Documentación relacionada, Flujo de una petición (escritura), Principios vigentes, Scripts principales, Stack

### Community 74 - "Documentación Kayro"
Cohesion: 0.33
Nodes (6): Arquitectura, Datos y contratos, Decisiones, Documentación Kayro, Negocio, Para el agente (empezar aquí)

### Community 75 - "react.svg"
Cohesion: 0.54
Nodes (7): Atom motif, Three elliptical atomic orbitals, Central circular nucleus, Cyan fill (#00D8FF), Iconify logos mark, React brand / technology mark, React logo

### Community 76 - "Comando: `desarrollo-dtos`"
Cohesion: 0.40
Nodes (5): Comando: `desarrollo-dtos`, Lecturas previas, Procedimiento, Reglas, Salida

### Community 77 - "Comando: `jpa-persistencia`"
Cohesion: 0.40
Nodes (5): Comando: `jpa-persistencia`, Lecturas previas, Procedimiento, Reglas, Salida

### Community 78 - "Agente Kayro — Catálogo de comandos"
Cohesion: 0.40
Nodes (5): Agente Kayro — Catálogo de comandos, Catálogo, Contexto obligatorio (leer bajo demanda), Cómo responde el agente, Reglas globales del agente

### Community 79 - "Negocio — Visión"
Cohesion: 0.40
Nodes (5): Módulo actual: Identidad, Módulos previstos, Negocio — Visión, Qué es Kayro, Reglas de producto para agentes

### Community 80 - "ladingPage.tsx"
Cohesion: 0.33
Nodes (4): capabilities, LandingPageProps, menu, positions

### Community 85 - "Base de datos — Persistencia JPA"
Cohesion: 0.50
Nodes (4): Base de datos — Persistencia JPA, Modelo actual (Identidad), Reglas para agentes, Variables

### Community 163 - "index.ts"
Cohesion: 0.13
Nodes (11): acceptedTypes, DocumentErrors, DocumentId, DocumentNames, documents, KycVerificationCard(), PerfilForm(), usePerfil() (+3 more)

### Community 165 - "main.tsx"
Cohesion: 0.32
Nodes (5): API_ERROR_EVENT, ApiErrorNotification, ApiErrorToast(), ToastMessage, store

### Community 172 - "UsuarioService"
Cohesion: 0.25
Nodes (7): PerfilDto, UsuarioDto, PerfilMapper, UsuarioMapper, GetAllUsuariosQuery, EditarPerfilUseCase, UsuarioService

## Knowledge Gaps
- **96 isolated node(s):** `com:kayro`, `USUARIO_YA_EXISTE`, `USUARIO_CORREO_YA_EXISTE`, `USUARIO_NO_ENCONTRADO`, `CREDENCIALES_INVALIDAS` (+91 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 527 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **109 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Frontend Dependencies`, `index.ts`, `Kayro Brand Assets`, `main.tsx`, `AuthScreen.tsx`, `solicitudCompraPaqueteAdminApi.ts`, `Usuario Controller API`, `useSolicitudCompraPaquete.ts`, `admin copy/presentation/screens/ConfimacionCompra.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `com:kayro`, `USUARIO_YA_EXISTE`, `USUARIO_CORREO_YA_EXISTE` to the rest of the system?**
  _96 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend Auth UI` be split into smaller, more focused modules?**
  _Cohesion score 0.13012477718360071 - nodes in this community are weakly interconnected._
- **Why does `Usuario` connect `Usuario` to `KycFile`, `lombok.AllArgsConstructor`, `SolicitudCompraPaqueteDto`, `LoginUseCase.java`, `FiltroDto`, `Usuario.java`, `org.springframework.data.jpa.repository.JpaRepository`, `UsuarioService`, `lombok.Data`, `UsuarioService.java`, `TipoPaquete`, `JWT Auth Filter`, `lombok.NoArgsConstructor`, `AuthService.java`, `RelacionRed`, `SolicitudCompraPaquete`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `API Client Base` be split into smaller, more focused modules?**
  _Cohesion score 0.0783673469387755 - nodes in this community are weakly interconnected._
- **Why does `AuthService` connect `lombok.AllArgsConstructor` to `SolicitudCompraPaqueteDto`, `Spring Security Config`, `UsuarioService`, `JwtAuthenticationFilter.java`, `TipoPaquete`, `AuthService.java`, `SolicitudCompraPaquete`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Frontend Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.053246753246753244 - nodes in this community are weakly interconnected._