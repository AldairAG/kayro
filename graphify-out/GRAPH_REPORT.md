# Graph Report - kayro  (2026-12-07)

## Corpus Check
- 222 files · ~39,098 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .properties 2, .css 2)

## Summary
- 1499 nodes · 3931 edges · 153 communities (58 shown, 95 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 213 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3322b5b0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend Auth UI
- API Client Base
- Frontend Dependencies
- Kayro Brand Assets
- Architecture Concepts
- PagarFacturaUseCase.java
- AuthScreen.tsx
- solicitudCompraPaqueteAdminApi.ts
- Usuario
- Spring Security Config
- Usuario Controller API
- UsuarioService.java
- lombok.Data
- ApiResponseWrapper
- SolicitudRetiroDto
- TS Node Compiler Options
- JwtAuthenticationFilter.java
- lombok.AllArgsConstructor
- JWT Auth Filter
- TipoPaquete
- Favicon Brand Mark
- Social Icon Sprite
- PagarFacturaUseCaseTest.java
- useSolicitudCompraPaquete.ts
- admin/presentation/screens/ConfimacionCompra.tsx
- TipoTransaccion
- environment
- AppError
- with
- Hero Visual Asset
- KycFile
- red.slice.ts
- KayroApplicationTests.java
- EstadoSolicitud
- Vite React Plugins
- TipoRango Enum
- Spring Boot Entry
- TSConfig Project Refs
- Red Depth Query
- Change Password UseCase
- Register Referral UseCase
- Update Profile Image
- Perfil Service
- Maven Kayro Module
- admin copy/presentation/screens/ConfimacionCompra.tsx
- Architecture Decision Records (ADR)
- usuario.slice.ts
- Checklist
- Arquitectura — Backend
- Arquitectura — Frontend
- AGENTS.md — Kayro
- SolicitudCompraPaquete
- Comando: `desarrollo-backend`
- Comando: `desarrollo-frontend`
- Comando: `testing`
- Negocio — Red de referidos
- .getCurrentUser
- vite.svg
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
- Base de datos — Persistencia JPA
- auditoria-seguridad
- desarrollo-backend
- desarrollo-dtos
- desarrollo-frontend
- desarrollo-fullstack
- allowBuilds
- jpa-persistencia
- redisenar
- testing
- preflight.md
- ActualizarKycFileUseCase.java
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
- App.tsx
- Wallet
- UsuarioService

## God Nodes (most connected - your core abstractions)
1. `Usuario` - 92 edges
2. `ApiResponseWrapper` - 38 edges
3. `AppException` - 32 edges
4. `AuthService` - 31 edges
5. `Factura` - 29 edges
6. `SolicitudCompraPaquete` - 29 edges
7. `SolicitudRetiro` - 29 edges
8. `EstadoSolicitud` - 28 edges
9. `ApiBase` - 27 edges
10. `SolicitudRetiroDto` - 25 edges

## Surprising Connections (you probably didn't know these)
- `FacturaController` --references--> `GetMisFacturasQuery`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/FacturaController.java → backend/src/main/java/com/kayro/aplication/financiero/query/GetMisFacturasQuery.java
- `FacturaController` --references--> `CrearFacturaUseCase`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/FacturaController.java → backend/src/main/java/com/kayro/aplication/financiero/usecase/CrearFacturaUseCase.java
- `FacturaController` --references--> `PagarFacturaUseCase`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/FacturaController.java → backend/src/main/java/com/kayro/aplication/financiero/usecase/PagarFacturaUseCase.java
- `GetMisFacturasQuery` --references--> `FacturaService`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/query/GetMisFacturasQuery.java → backend/src/main/java/com/kayro/domain/financiero/facturas/FacturaService.java
- `Factura` --references--> `Usuario`  [EXTRACTED]
  backend/src/main/java/com/kayro/domain/financiero/facturas/Factura.java → backend/src/main/java/com/kayro/domain/identidad/usuario/Usuario.java

## Import Cycles
- None detected.

## Communities (153 total, 95 thin omitted)

### Community 0 - "Frontend Auth UI"
Cohesion: 0.12
Nodes (25): LoginCredentials, loginUser, RegisterCredentials, registerUser, AuthRequestDto, AuthResponseDto, AuthSessionDto, LoginRequestDto (+17 more)

### Community 1 - "API Client Base"
Cohesion: 0.07
Nodes (24): api, API_ERROR_EVENT, ApiBase, apiBase, ApiErrorNotification, ApiErrorPayload, getApiErrorNotification(), isApiErrorPayload() (+16 more)

### Community 2 - "Frontend Dependencies"
Cohesion: 0.05
Nodes (54): dependencies, axios@^1.21.1, qrcode.react@^4.2.0, react@^19.3.1, react-dom@^19.3.1, react-redux@^9.3.1, @reduxjs/toolkit@^2.15.0, tailwindcss@^4.3.5 (+46 more)

### Community 3 - "Kayro Brand Assets"
Cohesion: 0.08
Nodes (32): react-router-dom@^7.18.7, solid black background, Kayro brand, global connectivity theme, stylized Earth globe, halftone-dot oceans, KAYRO logo / brand mark, metallic emerald-to-lime green (+24 more)

### Community 4 - "Architecture Concepts"
Cohesion: 0.04
Nodes (47): 10. Recursos y Referencias, 1. Visión General del Workspace, 2.1 Stack Tecnológico, 2.2 Estructura de Carpetas, 2.3 Gestión de Estado (Redux Toolkit), 2.4 Routing, 2.5 Estilos y marca, 2.6 Cliente HTTP (`ApiBase`) (+39 more)

### Community 5 - "PagarFacturaUseCase.java"
Cohesion: 0.13
Nodes (10): FacturaMapper, CrearFacturaUseCase, PagarFacturaUseCase, TransferirInternoUseCase, Factura, FacturaRepository, FacturaService, CrearFacturaUseCaseTest (+2 more)

### Community 6 - "AuthScreen.tsx"
Cohesion: 0.16
Nodes (13): AuthLayout(), AuthLayoutProps, AuthField(), AuthFieldProps, AuthScreen(), ForgotPasswordScreen(), ForgotPasswordScreenProps, LoginScreen() (+5 more)

### Community 7 - "solicitudCompraPaqueteAdminApi.ts"
Cohesion: 0.14
Nodes (26): ObtenerSolicitudesArgs, obtenerSolicitudesCompraPaquete, aprobarSolicitudCompraPaquete, rechazarSolicitudCompraPaquete, EstadoSolicitud, PageMetadataDto, SolicitudCompraPaqueteDto, SolicitudesPageDto (+18 more)

### Community 8 - "Usuario"
Cohesion: 0.13
Nodes (5): Paquete, Solicitud, Transaccion, Perfil, Usuario

### Community 11 - "Usuario Controller API"
Cohesion: 0.21
Nodes (10): ActualizarPerfilDto, PerfilDto, UsuarioPerfilDto, Perfil, PerfilFormValues, mapUsuarioDtoToPerfil(), actualizarPerfil(), emptyValues (+2 more)

### Community 13 - "lombok.Data"
Cohesion: 0.13
Nodes (8): CrearFacturaRequest, FacturaDto, TransferenciaDto, JwtResponse, InteresCompuesto, Rol, ADMINISTRADOR, USUARIO

### Community 14 - "ApiResponseWrapper"
Cohesion: 0.06
Nodes (19): FacturaController, SolicitudCompraPaqueteController, SolicitudRetiroController, TransferenciaController, AuthController, UsuarioController, AuthRequest, AuthSucces (+11 more)

### Community 15 - "SolicitudRetiroDto"
Cohesion: 0.19
Nodes (11): SolicitudRetiroDto, SolicitudRetiroMapper, GetSolicitudesRetiroByCurrentUserQuery, GetSolicitudesRetiroQuery, AprobarSolicitudRetiroUseCase, RechazarSolicitudRetiroUseCase, SolicitudRetiro, SolicitudRetiroRepository (+3 more)

### Community 16 - "TS Node Compiler Options"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 18 - "lombok.AllArgsConstructor"
Cohesion: 0.17
Nodes (10): GetMisFacturasQuery, CrearSolicitudRetiroUseCase, LoginUseCase, FindKycFileByCurrentUser, FindKycFileByEstado, UploadFIleUseCase, TransaccionService, AuthService (+2 more)

### Community 20 - "TipoPaquete"
Cohesion: 0.13
Nodes (12): SolicitudCompraPaqueteRequest, TipoPaquete, TIPO0, TIPO1, TIPO2, TIPO3, TIPO4, TIPO5 (+4 more)

### Community 22 - "Favicon Brand Mark"
Cohesion: 0.24
Nodes (11): alpha mask clipped to mark, blurred ellipse glow overlays, cyan accent glows (#47bfff), deep purple glow (#7e14ff), angular geometric brand mark, holographic purple-to-cyan look, lavender soft highlights (#ede6ff), site favicon (+3 more)

### Community 23 - "Social Icon Sprite"
Cohesion: 0.44
Nodes (11): Bluesky icon (#bluesky-icon), brand social media icons, Discord icon (#discord-icon), Documentation icon (#documentation-icon), near-black fill #08060d, GitHub icon (#github-icon), Social profile icon (#social-icon), purple stroke #aa3bff (+3 more)

### Community 24 - "PagarFacturaUseCaseTest.java"
Cohesion: 0.15
Nodes (13): TipoWallet, WALLET_COMISION, WALLET_DIVIDENDO, ConceptoTransaccion, DEPOSITO, PAGO_DIVIDENDO, PAGO_FACTURA, PAGO_INTERES_COMPUESTO (+5 more)

### Community 25 - "useSolicitudCompraPaquete.ts"
Cohesion: 0.15
Nodes (19): obtenerMisSolicitudes, crearSolicitudCompraPaquete, ParticipationPack, participationPacks, EstadoSolicitud, SolicitudCompraPaqueteDto, SolicitudCompraPaqueteRequestDto, TipoPaquete (+11 more)

### Community 26 - "admin/presentation/screens/ConfimacionCompra.tsx"
Cohesion: 0.20
Nodes (8): ConfimacionCompra(), formatDate(), PageSize, PaymentStatusFilter, PaymentTypeFilter, statusLabels, statusStyles, summaryCards

### Community 27 - "TipoTransaccion"
Cohesion: 0.29
Nodes (6): TipoTransaccion, EGRESO_TRANSFERENCIA, INGRESO, INGRESO_BONO, INGRESO_TRANSFERENCIA, RETIRO

### Community 28 - "environment"
Cohesion: 0.08
Nodes (26): VITE_API_BASE_URL, build, environment, networks, ports, restart, args, context (+18 more)

### Community 29 - "AppError"
Cohesion: 0.08
Nodes (32): AuthErrors, CREDENCIALES_INVALIDAS, EMAIL_Y_PASSWORD_REQUERIDOS, USUARIO_CORREO_YA_EXISTE, USUARIO_NO_ENCONTRADO, USUARIO_YA_EXISTE, FacturaErrors, FACTURA_NO_ENCONTRADA (+24 more)

### Community 30 - "with"
Cohesion: 0.12
Nodes (16): runs-on, steps, jobs, deploy, name, on, push, branches (+8 more)

### Community 31 - "Hero Visual Asset"
Cohesion: 0.44
Nodes (8): Solid black background, Dashed vertical connecting lines, Hero visual, Isometric stacked platforms, Layer stack platform motif, Purple crystalline glow, Solid glowing bottom slab, Wireframe top layer

### Community 32 - "KycFile"
Cohesion: 0.08
Nodes (13): KycFileDto, SaveFile, KycFileMapper, EstadoKyc, APROBADO, PENDIENTE, RECHAZADO, TipoKycFile (+5 more)

### Community 33 - "red.slice.ts"
Cohesion: 0.53
Nodes (4): RedUsuarioDto, RedUsuario, mapRedUsuarioDto(), obtenerRed()

### Community 35 - "EstadoSolicitud"
Cohesion: 0.28
Nodes (4): EstadoSolicitud, APROBADA, PENDIENTE, RECHAZADA

### Community 36 - "Vite React Plugins"
Cohesion: 0.20
Nodes (9): Acceso | Kayro, Kayro, lang=es, /src/main.tsx, div#root, theme-color #102b49, Expanding the ESLint configuration, React Compiler (+1 more)

### Community 53 - "admin copy/presentation/screens/ConfimacionCompra.tsx"
Cohesion: 0.15
Nodes (11): ConfimacionCompra(), demoPayments, formatDate(), PageSize, PaymentRequest, PaymentStatus, PaymentStatusFilter, PaymentTypeFilter (+3 more)

### Community 54 - "Architecture Decision Records (ADR)"
Cohesion: 0.20
Nodes (10): ADR-001 — Dos apps independientes (sin monorepo contracts), ADR-002 — Clean Architecture pragmática en Spring, ADR-003 — Features por capas en frontend, ADR-004 — Frontera API = DTOs duales (+ OpenAPI futuro), ADR-005 — CQRS ligero, ADR-006 — Auth JWT Bearer único, ADR-007 — Red como closure table, ADR-008 — Persistencia Hibernate ddl-auto (transitorio) (+2 more)

### Community 55 - "usuario.slice.ts"
Cohesion: 0.18
Nodes (8): acceptedTypes, DocumentErrors, DocumentId, DocumentNames, documents, initialState, usuarioSlice, UsuarioState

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
Cohesion: 0.15
Nodes (13): SolicitudCompraPaqueteDto, SolicitudCompraPaqueteMapper, GetSolicitudesCompraPaqueteByCurrentUserQuery, GetSolicitudesCompraPaqueteQuery, AprobarSolicitudCompraPaqueteUseCase, CrearSolicitudCompraPaqueteUseCase, RechazarSolicitudCompraPaqueteUseCase, SolicitudCompraPaquete (+5 more)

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

### Community 66 - ".getCurrentUser"
Cohesion: 0.25
Nodes (3): PagarFacturaRequest, SolicitudRetiroRequest, TransferenciaRequest

### Community 67 - "vite.svg"
Cohesion: 0.42
Nodes (9): Blurred gradient ellipses, Vite brand, Cyan glow accents (#00c2ff), Dark-mode aware parenthesis fill, Lilac soft highlights (#eee6ff), Vite logo, Flanking parentheses, Purple brand fill (#9135ff / #8900ff) (+1 more)

### Community 70 - "Comando: `desarrollo-fullstack`"
Cohesion: 0.33
Nodes (6): Anti-patrones, Comando: `desarrollo-fullstack`, Criterios de sincronización, Lecturas previas, Pipeline (no reordenar), Salida

### Community 71 - "Comando: `redisenar`"
Cohesion: 0.33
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

### Community 85 - "Base de datos — Persistencia JPA"
Cohesion: 0.50
Nodes (4): Base de datos — Persistencia JPA, Modelo actual (Identidad), Reglas para agentes, Variables

### Community 163 - "App.tsx"
Cohesion: 0.13
Nodes (24): App(), AppRoutes(), handleLogout(), AuthenticationRoute(), AuthView, UsuariosScreen(), UsuariosScreen(), clearStoredAuthToken() (+16 more)

### Community 170 - "Wallet"
Cohesion: 0.25
Nodes (4): TransferenciaMapper, Wallet, WalletRepository, WalletService

### Community 172 - "UsuarioService"
Cohesion: 0.06
Nodes (19): PerfilDto, UsuarioDto, PerfilMapper, UsuarioMapper, GetRedQuery, EditarPerfilUseCase, RegisterUseCase, TransaccionRepository (+11 more)

## Knowledge Gaps
- **121 isolated node(s):** `FACTURA_NO_ENCONTRADA`, `FACTURA_NO_PENDIENTE`, `PAGO_PROPIA_FACTURA`, `SALDO_INSUFICIENTE`, `DEPOSITO` (+116 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 530 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **95 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Usuario` connect `Usuario` to `.getCurrentUser`, `PagarFacturaUseCase.java`, `Wallet`, `UsuarioService`, `lombok.Data`, `UsuarioService.java`, `SolicitudRetiroDto`, `lombok.AllArgsConstructor`, `JWT Auth Filter`, `TipoPaquete`, `PagarFacturaUseCaseTest.java`, `SolicitudCompraPaquete`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Usuario` (e.g. with `.failsWhenTransferringToSelf()` and `.failsWhenWalletBalanceIsInsufficient()`) actually correct?**
  _`Usuario` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `FACTURA_NO_ENCONTRADA`, `FACTURA_NO_PENDIENTE`, `PAGO_PROPIA_FACTURA` to the rest of the system?**
  _121 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend Auth UI` be split into smaller, more focused modules?**
  _Cohesion score 0.11948790896159317 - nodes in this community are weakly interconnected._
- **Why does `react` connect `App.tsx` to `Frontend Auth UI`, `API Client Base`, `Frontend Dependencies`, `Kayro Brand Assets`, `AuthScreen.tsx`, `solicitudCompraPaqueteAdminApi.ts`, `Usuario Controller API`, `admin copy/presentation/screens/ConfimacionCompra.tsx`, `usuario.slice.ts`, `useSolicitudCompraPaquete.ts`, `admin/presentation/screens/ConfimacionCompra.tsx`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `API Client Base` be split into smaller, more focused modules?**
  _Cohesion score 0.06766917293233082 - nodes in this community are weakly interconnected._
- **Why does `AuthService` connect `lombok.AllArgsConstructor` to `.getCurrentUser`, `Spring Security Config`, `UsuarioService`, `SolicitudRetiroDto`, `JwtAuthenticationFilter.java`, `TipoPaquete`, `PagarFacturaUseCaseTest.java`, `SolicitudCompraPaquete`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._