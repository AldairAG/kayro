# Graph Report - kayro  (2026-12-07)

## Corpus Check
- 208 files · ~37,434 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 6, .properties 2, .css 2)

## Summary
- 1426 nodes · 3523 edges · 156 communities (57 shown, 99 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 164 edges (avg confidence: 0.85)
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
- Usuario
- AuthScreen.tsx
- solicitudCompraPaqueteAdminApi.ts
- Spring Security Config
- Usuario Controller API
- UsuarioService.java
- lombok.Data
- SolicitudCompraPaqueteController.java
- SolicitudRetiroDto
- TS Node Compiler Options
- JwtAuthenticationFilter.java
- list
- JWT Auth Filter
- TipoPaquete
- Favicon Brand Mark
- Social Icon Sprite
- AprobarSolicitudRetiroUseCaseTest.java
- RelacionRed
- ApiResponseWrapper
- Maven Wrapper Script
- environment
- AppError
- with
- Hero Visual Asset
- TipoKycFile
- red.slice.ts
- org.springframework.http.ResponseEntity
- EstadoSolicitud
- Vite React Plugins
- TipoRango Enum
- Spring Boot Entry
- LoginUseCase.java
- TSConfig Project Refs
- Red Depth Query
- Change Password UseCase
- Register Referral UseCase
- Update Profile Image
- Perfil Service
- Maven Kayro Module
- admin copy/presentation/screens/ConfimacionCompra.tsx
- Architecture Decision Records (ADR)
- react
- Checklist
- Arquitectura — Backend
- Arquitectura — Frontend
- AGENTS.md — Kayro
- lombok.AllArgsConstructor
- Comando: `desarrollo-backend`
- Comando: `desarrollo-frontend`
- Comando: `testing`
- Negocio — Red de referidos
- .execute
- vite.svg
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
- org.springframework.data.jpa.repository.JpaRepository
- lombok.AllArgsConstructor
- RegisterUseCase.java

## God Nodes (most connected - your core abstractions)
1. `Usuario` - 74 edges
2. `ApiResponseWrapper` - 38 edges
3. `AppException` - 32 edges
4. `AuthService` - 31 edges
5. `SolicitudCompraPaquete` - 29 edges
6. `SolicitudRetiro` - 29 edges
7. `EstadoSolicitud` - 28 edges
8. `Wallet` - 27 edges
9. `ApiBase` - 27 edges
10. `SolicitudRetiroDto` - 25 edges

## Surprising Connections (you probably didn't know these)
- `TransferenciaController` --references--> `TransferirInternoUseCase`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/controller/TransferenciaController.java → backend/src/main/java/com/kayro/aplication/financiero/usecase/TransferirInternoUseCase.java
- `TransferirInternoUseCase` --references--> `WalletService`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/usecase/TransferirInternoUseCase.java → backend/src/main/java/com/kayro/domain/financiero/wallet/WalletService.java
- `WalletRepository` --references--> `Wallet`  [EXTRACTED]
  backend/src/main/java/com/kayro/domain/financiero/wallet/WalletRepository.java → backend/src/main/java/com/kayro/domain/financiero/wallet/Wallet.java
- `WalletService` --references--> `WalletRepository`  [EXTRACTED]
  backend/src/main/java/com/kayro/domain/financiero/wallet/WalletService.java → backend/src/main/java/com/kayro/domain/financiero/wallet/WalletRepository.java
- `RechazarSolicitudRetiroUseCase` --references--> `WalletService`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/usecase/RechazarSolicitudRetiroUseCase.java → backend/src/main/java/com/kayro/domain/financiero/wallet/WalletService.java

## Import Cycles
- None detected.

## Communities (156 total, 99 thin omitted)

### Community 0 - "Frontend Auth UI"
Cohesion: 0.20
Nodes (13): LoginCredentials, RegisterCredentials, AuthRequestDto, AuthResponseDto, AuthSessionDto, LoginRequestDto, login(), register() (+5 more)

### Community 1 - "API Client Base"
Cohesion: 0.05
Nodes (37): api, API_ERROR_EVENT, ApiBase, ApiErrorNotification, ApiErrorPayload, getApiErrorNotification(), isApiErrorPayload(), isPublicRoute() (+29 more)

### Community 2 - "Frontend Dependencies"
Cohesion: 0.05
Nodes (54): dependencies, axios@^1.21.1, qrcode.react@^4.2.0, react@^19.3.1, react-dom@^19.3.1, react-redux@^9.3.1, @reduxjs/toolkit@^2.15.0, tailwindcss@^4.3.5 (+46 more)

### Community 3 - "Kayro Brand Assets"
Cohesion: 0.08
Nodes (32): react-router-dom@^7.18.7, solid black background, Kayro brand, global connectivity theme, stylized Earth globe, halftone-dot oceans, KAYRO logo / brand mark, metallic emerald-to-lime green (+24 more)

### Community 4 - "Architecture Concepts"
Cohesion: 0.04
Nodes (47): 10. Recursos y Referencias, 1. Visión General del Workspace, 2.1 Stack Tecnológico, 2.2 Estructura de Carpetas, 2.3 Gestión de Estado (Redux Toolkit), 2.4 Routing, 2.5 Estilos y marca, 2.6 Cliente HTTP (`ApiBase`) (+39 more)

### Community 5 - "Usuario"
Cohesion: 0.34
Nodes (6): Solicitud, SolicitudCompraPaquete, SolicitudRetiro, Wallet, Transaccion, Usuario

### Community 6 - "AuthScreen.tsx"
Cohesion: 0.12
Nodes (19): loginUser, registerUser, storeAuthToken(), AuthLayout(), AuthLayoutProps, AuthField(), AuthFieldProps, useAuth() (+11 more)

### Community 7 - "solicitudCompraPaqueteAdminApi.ts"
Cohesion: 0.10
Nodes (34): ObtenerSolicitudesArgs, obtenerSolicitudesCompraPaquete, aprobarSolicitudCompraPaquete, rechazarSolicitudCompraPaquete, EstadoSolicitud, PageMetadataDto, SolicitudCompraPaqueteDto, SolicitudesPageDto (+26 more)

### Community 11 - "Usuario Controller API"
Cohesion: 0.20
Nodes (13): actualizarPerfil, ActualizarPerfilDto, PerfilDto, UsuarioPerfilDto, Perfil, PerfilFormValues, mapUsuarioDtoToPerfil(), actualizarPerfil() (+5 more)

### Community 14 - "SolicitudCompraPaqueteController.java"
Cohesion: 0.17
Nodes (6): TransferenciaController, AuthController, JwtResponse, LoginUseCase, KycFileController, SistemaController

### Community 15 - "SolicitudRetiroDto"
Cohesion: 0.19
Nodes (8): SolicitudRetiroController, SolicitudRetiroDto, SolicitudRetiroMapper, GetSolicitudesRetiroByCurrentUserQuery, GetSolicitudesRetiroQuery, AprobarSolicitudRetiroUseCase, RechazarSolicitudRetiroUseCase, SolicitudRetiroService

### Community 16 - "TS Node Compiler Options"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 18 - "list"
Cohesion: 0.15
Nodes (10): KycFileDto, KycFileMapper, FindKycFileByCurrentUser, FindKycFileByEstado, EstadoKyc, APROBADO, PENDIENTE, RECHAZADO (+2 more)

### Community 20 - "TipoPaquete"
Cohesion: 0.15
Nodes (9): TipoPaquete, TIPO0, TIPO1, TIPO2, TIPO3, TIPO4, TIPO5, TIPO6 (+1 more)

### Community 22 - "Favicon Brand Mark"
Cohesion: 0.24
Nodes (11): alpha mask clipped to mark, blurred ellipse glow overlays, cyan accent glows (#47bfff), deep purple glow (#7e14ff), angular geometric brand mark, holographic purple-to-cyan look, lavender soft highlights (#ede6ff), site favicon (+3 more)

### Community 23 - "Social Icon Sprite"
Cohesion: 0.44
Nodes (11): Bluesky icon (#bluesky-icon), brand social media icons, Discord icon (#discord-icon), Documentation icon (#documentation-icon), near-black fill #08060d, GitHub icon (#github-icon), Social profile icon (#social-icon), purple stroke #aa3bff (+3 more)

### Community 24 - "AprobarSolicitudRetiroUseCaseTest.java"
Cohesion: 0.05
Nodes (29): SolicitudRetiroRequest, TransferenciaDto, TransferenciaRequest, TransferenciaMapper, TransferirInternoUseCase, TipoWallet, WALLET_COMISION, WALLET_DIVIDENDO (+21 more)

### Community 25 - "RelacionRed"
Cohesion: 0.27
Nodes (3): RedRepository, RelacionRed, RelacionRedId

### Community 27 - "Maven Wrapper Script"
Cohesion: 0.27
Nodes (8): FiltroUsuariosDto, UsuarioDto, Usuario, mapUsuarioDto(), obtenerUsuarios(), initialState, usuarioSlice, UsuarioState

### Community 28 - "environment"
Cohesion: 0.08
Nodes (26): VITE_API_BASE_URL, build, environment, networks, ports, restart, args, context (+18 more)

### Community 29 - "AppError"
Cohesion: 0.11
Nodes (19): SolicitudRetiroErrors, SALDO_INSUFICIENTE, SOLICITUD_NO_ENCONTRADA, SOLICITUD_NO_PENDIENTE, TransferenciaErrors, SALDO_INSUFICIENTE, TRANSFERENCIA_A_SI_MISMO, WalletErrors (+11 more)

### Community 30 - "with"
Cohesion: 0.12
Nodes (16): runs-on, steps, jobs, deploy, name, on, push, branches (+8 more)

### Community 31 - "Hero Visual Asset"
Cohesion: 0.44
Nodes (8): Solid black background, Dashed vertical connecting lines, Hero visual, Isometric stacked platforms, Layer stack platform motif, Purple crystalline glow, Solid glowing bottom slab, Wireframe top layer

### Community 32 - "TipoKycFile"
Cohesion: 0.12
Nodes (6): SaveFile, TipoKycFile, COMPROBANTE_DOMICILIO, DOCUMENTO_IDENTIDAD, SELFIE, FileStorageService

### Community 33 - "red.slice.ts"
Cohesion: 0.29
Nodes (8): apiBase, RedUsuarioDto, RedUsuario, mapRedUsuarioDto(), obtenerRed(), initialState, redSlice, RedState

### Community 35 - "EstadoSolicitud"
Cohesion: 0.19
Nodes (6): EstadoSolicitud, APROBADA, PENDIENTE, RECHAZADA, SolicitudCompraPaqueteRepository, SolicitudRetiroRepository

### Community 36 - "Vite React Plugins"
Cohesion: 0.20
Nodes (9): Acceso | Kayro, Kayro, lang=es, /src/main.tsx, div#root, theme-color #102b49, Expanding the ESLint configuration, React Compiler (+1 more)

### Community 39 - "LoginUseCase.java"
Cohesion: 0.17
Nodes (6): AuthErrors, CREDENCIALES_INVALIDAS, EMAIL_Y_PASSWORD_REQUERIDOS, USUARIO_CORREO_YA_EXISTE, USUARIO_NO_ENCONTRADO, USUARIO_YA_EXISTE

### Community 53 - "admin copy/presentation/screens/ConfimacionCompra.tsx"
Cohesion: 0.15
Nodes (11): ConfimacionCompra(), demoPayments, formatDate(), PageSize, PaymentRequest, PaymentStatus, PaymentStatusFilter, PaymentTypeFilter (+3 more)

### Community 54 - "Architecture Decision Records (ADR)"
Cohesion: 0.20
Nodes (10): ADR-001 — Dos apps independientes (sin monorepo contracts), ADR-002 — Clean Architecture pragmática en Spring, ADR-003 — Features por capas en frontend, ADR-004 — Frontera API = DTOs duales (+ OpenAPI futuro), ADR-005 — CQRS ligero, ADR-006 — Auth JWT Bearer único, ADR-007 — Red como closure table, ADR-008 — Persistencia Hibernate ddl-auto (transitorio) (+2 more)

### Community 55 - "react"
Cohesion: 0.22
Nodes (10): UsuariosScreen(), UsuariosScreen(), acceptedTypes, DocumentErrors, DocumentId, DocumentNames, documents, obtenerUsuarios (+2 more)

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

### Community 61 - "lombok.AllArgsConstructor"
Cohesion: 0.18
Nodes (18): SolicitudCompraPaqueteMapper, GetSolicitudesCompraPaqueteByCurrentUserQuery, GetSolicitudesCompraPaqueteQuery, AprobarSolicitudCompraPaqueteUseCase, CrearSolicitudCompraPaqueteUseCase, CrearSolicitudRetiroUseCase, RechazarSolicitudCompraPaqueteUseCase, UploadFIleUseCase (+10 more)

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

### Community 68 - "AuthSucces"
Cohesion: 0.25
Nodes (7): AuthSucces, LOGIN_EXITOSO, OPERACION_EXITOSA, PERFIL_COMPLETADO, REGISTRO_EXITOSO, USUARIO_ACTUALIZADO, USUARIO_ELIMINADO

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
Nodes (19): App(), AppRoutes(), handleLogout(), AuthenticationRoute(), AuthView, clearStoredAuthToken(), navigate(), KycVerificationCard() (+11 more)

### Community 170 - "org.springframework.data.jpa.repository.JpaRepository"
Cohesion: 0.23
Nodes (4): WalletRepository, TransaccionRepository, PerfilRepository, UsuarioRepository

### Community 172 - "lombok.AllArgsConstructor"
Cohesion: 0.15
Nodes (9): UsuarioController, PerfilDto, UsuarioDto, PerfilMapper, UsuarioMapper, GetAllUsuariosQuery, GetRedQuery, EditarPerfilUseCase (+1 more)

### Community 173 - "RegisterUseCase.java"
Cohesion: 0.12
Nodes (12): AuthRequest, RegisterUseCase, Perfil, RedService, Rol, ADMINISTRADOR, USUARIO, TipoRango (+4 more)

## Knowledge Gaps
- **116 isolated node(s):** `com:kayro`, `SALDO_INSUFICIENTE`, `TRANSFERENCIA_A_SI_MISMO`, `DEPOSITO`, `RETIRO_WALLET_DIVIDENDO` (+111 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 524 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **99 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `API Client Base`, `Frontend Dependencies`, `App.tsx`, `Kayro Brand Assets`, `AuthScreen.tsx`, `solicitudCompraPaqueteAdminApi.ts`, `Usuario Controller API`, `admin copy/presentation/screens/ConfimacionCompra.tsx`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Usuario` (e.g. with `.failsWhenTransferringToSelf()` and `.failsWhenWalletBalanceIsInsufficient()`) actually correct?**
  _`Usuario` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `com:kayro`, `SALDO_INSUFICIENTE`, `TRANSFERENCIA_A_SI_MISMO` to the rest of the system?**
  _116 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `API Client Base` be split into smaller, more focused modules?**
  _Cohesion score 0.05365686944634313 - nodes in this community are weakly interconnected._
- **Why does `AuthService` connect `lombok.AllArgsConstructor` to `LoginUseCase.java`, `Spring Security Config`, `lombok.AllArgsConstructor`, `RegisterUseCase.java`, `SolicitudRetiroDto`, `JwtAuthenticationFilter.java`, `list`, `AprobarSolicitudRetiroUseCaseTest.java`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Frontend Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05200501253132832 - nodes in this community are weakly interconnected._
- **Why does `Usuario` connect `Usuario` to `.execute`, `LoginUseCase.java`, `Usuario.java`, `org.springframework.data.jpa.repository.JpaRepository`, `lombok.AllArgsConstructor`, `RegisterUseCase.java`, `UsuarioService.java`, `lombok.Data`, `JWT Auth Filter`, `TipoPaquete`, `.getAuthorities`, `AprobarSolicitudRetiroUseCaseTest.java`, `RelacionRed`, `lombok.AllArgsConstructor`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._