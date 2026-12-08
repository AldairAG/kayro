# Graph Report - kayro  (2026-12-07)

## Corpus Check
- 292 files · ~48,442 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 6, .wsd 5, .properties 2)

## Summary
- 1763 nodes · 4877 edges · 174 communities (75 shown, 99 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 192 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8713e42f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend Auth UI
- API Client Base
- eslint.config.js
- Kayro Brand Assets
- Architecture Concepts
- ApiResponseWrapper
- AuthScreen.tsx
- solicitudCompraPaqueteAdminApi.ts
- Usuario
- Spring Security Config
- Usuario Controller API
- @reduxjs/toolkit
- lombok.Data
- org.springframework.http.ResponseEntity
- AuthService
- TS Node Compiler Options
- JwtAuthenticationFilter.java
- org.springframework.transaction.annotation.Transactional
- JWT Auth Filter
- SupportMapper.java
- useSolicitudRetiro.ts
- Favicon Brand Mark
- Social Icon Sprite
- FacturaScreen.tsx
- useSolicitudCompraPaquete.ts
- useTransferencias.ts
- org.springframework.data.domain.Page
- environment
- AppError
- with
- Hero Visual Asset
- FiltroDto
- lombok.NoArgsConstructor
- lombok.AllArgsConstructor
- AppException
- Vite React Plugins
- TipoRango Enum
- Spring Boot Entry
- KycFile
- TSConfig Project Refs
- Red Depth Query
- Change Password UseCase
- Register Referral UseCase
- Update Profile Image
- Perfil Service
- Maven Kayro Module
- admin copy/presentation/screens/ConfimacionCompra.tsx
- Architecture Decision Records (ADR)
- usuarioApi.ts
- Checklist
- Arquitectura — Backend
- Arquitectura — Frontend
- AGENTS.md — Kayro
- SupportTicket
- Comando: `desarrollo-backend`
- Comando: `desarrollo-frontend`
- Comando: `testing`
- Negocio — Red de referidos
- react-redux
- vite.svg
- CrearTicketUseCase.java
- UsuarioController.java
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
- SupportErrors
- SolicitudRetiro
- org.springframework.web.bind.annotation.RequestMapping
- org.springframework.data.jpa.repository.JpaRepository
- Base de datos — Persistencia JPA
- auditoria-seguridad
- desarrollo-backend
- desarrollo-dtos
- desarrollo-frontend
- desarrollo-fullstack
- devDependencies
- allowBuilds
- jpa-persistencia
- redisenar
- testing
- preflight.md
- UsuarioService.java
- ActualizarKycFileUseCase.java
- org.junit.jupiter.api.Test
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
- Factura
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
- ConceptoTransaccion
- package.json
- redApi.ts
- dependencies
- AuthErrors
- FacturaErrors
- TipoTransaccion
- UsuarioService
- vite.config.ts
- WalletErrors
- scripts

## God Nodes (most connected - your core abstractions)
1. `Usuario` - 74 edges
2. `ApiResponseWrapper` - 59 edges
3. `AppException` - 56 edges
4. `AuthService` - 49 edges
5. `SupportTicket` - 33 edges
6. `ApiBase` - 30 edges
7. `react` - 30 edges
8. `Wallet` - 29 edges
9. `@reduxjs/toolkit` - 29 edges
10. `TipoPaquete` - 28 edges

## Surprising Connections (you probably didn't know these)
- `AuthenticationRoute()` --calls--> `AuthScreen()`  [EXTRACTED]
  frontend/src/App.tsx → frontend/src/features/identidad/auth/presentation/screens/AuthScreen.tsx
- `AppRoutes()` --calls--> `FacturaScreen()`  [EXTRACTED]
  frontend/src/App.tsx → frontend/src/features/financiera/factura/presentation/screens/FacturaScreen.tsx
- `AppRoutes()` --calls--> `LicenciasScreen()`  [EXTRACTED]
  frontend/src/App.tsx → frontend/src/features/financiera/paquetes/presentation/screens/Licencias.tsx
- `AppRoutes()` --calls--> `RetiroScreen()`  [EXTRACTED]
  frontend/src/App.tsx → frontend/src/features/financiera/retiro/presentation/screens/RetiroScreen.tsx
- `AppRoutes()` --calls--> `TransferenciasScreen()`  [EXTRACTED]
  frontend/src/App.tsx → frontend/src/features/financiera/transferencias/presentation/screens/TransferenciasScreens.tsx

## Import Cycles
- None detected.

## Communities (174 total, 99 thin omitted)

### Community 0 - "Frontend Auth UI"
Cohesion: 0.13
Nodes (21): apiBase, LoginCredentials, loginUser, RegisterCredentials, registerUser, AuthRequestDto, AuthResponseDto, AuthSessionDto (+13 more)

### Community 1 - "API Client Base"
Cohesion: 0.08
Nodes (17): api, API_ERROR_EVENT, ApiBase, ApiErrorNotification, ApiErrorPayload, getApiErrorNotification(), isApiErrorPayload(), isPublicRoute() (+9 more)

### Community 2 - "eslint.config.js"
Cohesion: 0.15
Nodes (12): eslint@^10.14.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.7, globals@^17.13.0, typescript-eslint@^8.72.1, eslint, @eslint/js (+4 more)

### Community 3 - "Kayro Brand Assets"
Cohesion: 0.06
Nodes (32): react-router-dom@^7.18.7, App(), AppRoutes(), handleLogout(), AuthenticationRoute(), AuthView, Header(), HeaderProps (+24 more)

### Community 4 - "Architecture Concepts"
Cohesion: 0.04
Nodes (47): 10. Recursos y Referencias, 1. Visión General del Workspace, 2.1 Stack Tecnológico, 2.2 Estructura de Carpetas, 2.3 Gestión de Estado (Redux Toolkit), 2.4 Routing, 2.5 Estilos y marca, 2.6 Cliente HTTP (`ApiBase`) (+39 more)

### Community 6 - "AuthScreen.tsx"
Cohesion: 0.07
Nodes (22): solid black background, Kayro brand, global connectivity theme, stylized Earth globe, halftone-dot oceans, KAYRO logo / brand mark, metallic emerald-to-lime green, orbiting metallic swooshes (+14 more)

### Community 7 - "solicitudCompraPaqueteAdminApi.ts"
Cohesion: 0.10
Nodes (33): ObtenerSolicitudesArgs, obtenerSolicitudesCompraPaquete, aprobarSolicitudCompraPaquete, rechazarSolicitudCompraPaquete, EstadoSolicitud, PageMetadataDto, SolicitudCompraPaqueteDto, SolicitudesPageDto (+25 more)

### Community 8 - "Usuario"
Cohesion: 0.12
Nodes (10): TransferenciaDto, TransferenciaMapper, Paquete, TipoWallet, WALLET_COMISION, WALLET_DIVIDENDO, Wallet, Transaccion (+2 more)

### Community 11 - "Usuario Controller API"
Cohesion: 0.08
Nodes (22): actualizarPerfil, ActualizarPerfilDto, PerfilDto, UsuarioPerfilDto, Perfil, PerfilFormValues, mapUsuarioDtoToPerfil(), actualizarPerfil() (+14 more)

### Community 12 - "@reduxjs/toolkit"
Cohesion: 0.17
Nodes (20): obtenerMisFacturas, crearFactura, pagarFactura, CrearFacturaRequestDto, EstadoFactura, FacturaDto, PagarFacturaRequestDto, TipoPaqueteFactura (+12 more)

### Community 13 - "lombok.Data"
Cohesion: 0.13
Nodes (15): PerfilActualDto, UsuarioActualDto, WalletDto, SupportAssignmentDto, SupportAttachmentDto, SupportMessageDto, InteresCompuesto, Solicitud (+7 more)

### Community 14 - "org.springframework.http.ResponseEntity"
Cohesion: 0.15
Nodes (3): KycFileController, SupportCategoryController, SupportTicketController

### Community 15 - "AuthService"
Cohesion: 0.17
Nodes (10): FacturaController, CrearFacturaRequest, FacturaDto, PagarFacturaRequest, FacturaMapper, GetMisFacturasQuery, CrearFacturaUseCase, PagarFacturaUseCase (+2 more)

### Community 16 - "TS Node Compiler Options"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 18 - "org.springframework.transaction.annotation.Transactional"
Cohesion: 0.18
Nodes (15): SolicitudRetiroController, SolicitudRetiroDto, SolicitudRetiroMapper, GetSolicitudesRetiroByCurrentUserQuery, GetSolicitudesRetiroQuery, RechazarSolicitudRetiroUseCase, EstadoSolicitud, APROBADA (+7 more)

### Community 20 - "SupportMapper.java"
Cohesion: 0.14
Nodes (10): SupportCategoryDto, SupportTicketDto, SupportMapper, GetCategoriasActivasQuery, GetCategoriasAdminQuery, ActualizarCategoriaUseCase, CrearCategoriaUseCase, SupportCategory (+2 more)

### Community 21 - "useSolicitudRetiro.ts"
Cohesion: 0.14
Nodes (20): obtenerMisSolicitudesRetiro, crearSolicitudRetiro, CrearSolicitudRetiroDto, EstadoSolicitudRetiro, SolicitudRetiroDto, TipoWalletRetiro, SolicitudRetiro, mapFechaSolicitud() (+12 more)

### Community 22 - "Favicon Brand Mark"
Cohesion: 0.24
Nodes (11): alpha mask clipped to mark, blurred ellipse glow overlays, cyan accent glows (#47bfff), deep purple glow (#7e14ff), angular geometric brand mark, holographic purple-to-cyan look, lavender soft highlights (#ede6ff), site favicon (+3 more)

### Community 23 - "Social Icon Sprite"
Cohesion: 0.44
Nodes (11): Bluesky icon (#bluesky-icon), brand social media icons, Discord icon (#discord-icon), Documentation icon (#documentation-icon), near-black fill #08060d, GitHub icon (#github-icon), Social profile icon (#social-icon), purple stroke #aa3bff (+3 more)

### Community 24 - "FacturaScreen.tsx"
Cohesion: 0.38
Nodes (3): FacturaScreen(), formatAmount(), formatDate()

### Community 25 - "useSolicitudCompraPaquete.ts"
Cohesion: 0.13
Nodes (19): obtenerMisSolicitudes, crearSolicitudCompraPaquete, ParticipationPack, participationPacks, EstadoSolicitud, SolicitudCompraPaqueteDto, SolicitudCompraPaqueteRequestDto, TipoPaquete (+11 more)

### Community 26 - "useTransferencias.ts"
Cohesion: 0.14
Nodes (18): transferirInterno, TipoWalletTransferencia, TransferenciaDto, TransferenciaRequestDto, Transferencia, mapDate(), mapTransferenciaDto(), transferir() (+10 more)

### Community 27 - "org.springframework.data.domain.Page"
Cohesion: 0.07
Nodes (27): SolicitudCompraPaqueteController, SolicitudCompraPaqueteDto, SolicitudCompraPaqueteRequest, SolicitudCompraPaqueteMapper, GetSolicitudesCompraPaqueteByCurrentUserQuery, GetSolicitudesCompraPaqueteQuery, AprobarSolicitudCompraPaqueteUseCase, CrearSolicitudCompraPaqueteUseCase (+19 more)

### Community 28 - "environment"
Cohesion: 0.08
Nodes (26): VITE_API_BASE_URL, build, environment, networks, ports, restart, args, context (+18 more)

### Community 29 - "AppError"
Cohesion: 0.18
Nodes (11): TransferenciaErrors, SALDO_INSUFICIENTE, TRANSFERENCIA_A_SI_MISMO, UsuarioErrors, USUARIO_NO_ENCONTRADO, KycFileErrors, DOCUMENTO_NO_ENCONTRADO, DOCUMENTOS_NO_ENCONTRADOS (+3 more)

### Community 30 - "with"
Cohesion: 0.12
Nodes (16): runs-on, steps, jobs, deploy, name, on, push, branches (+8 more)

### Community 31 - "Hero Visual Asset"
Cohesion: 0.44
Nodes (8): Solid black background, Dashed vertical connecting lines, Hero visual, Isometric stacked platforms, Layer stack platform motif, Purple crystalline glow, Solid glowing bottom slab, Wireframe top layer

### Community 33 - "lombok.NoArgsConstructor"
Cohesion: 0.18
Nodes (6): SolicitudRetiroRequest, TransferenciaRequest, ActualizarCategoriaRequest, AgregarMensajeRequest, CambiarEstadoTicketRequest, CrearCategoriaRequest

### Community 34 - "lombok.AllArgsConstructor"
Cohesion: 0.16
Nodes (17): GetMisTicketsQuery, GetTicketDetalleQuery, GetTicketsAdminQuery, AdjuntarArchivoUseCase, AgregarMensajeUseCase, CambiarEstadoTicketUseCase, CrearTicketUseCase, TicketStatus (+9 more)

### Community 35 - "AppException"
Cohesion: 0.24
Nodes (5): CrearSolicitudRetiroUseCase, TransferirInternoUseCase, WalletService, TransaccionService, AppException

### Community 36 - "Vite React Plugins"
Cohesion: 0.20
Nodes (9): Acceso | Kayro, Kayro, lang=es, /src/main.tsx, div#root, theme-color #102b49, Expanding the ESLint configuration, React Compiler (+1 more)

### Community 39 - "KycFile"
Cohesion: 0.08
Nodes (18): KycFileDto, SaveFile, KycFileMapper, FindKycFileByCurrentUser, FindKycFileByEstado, UploadFIleUseCase, EstadoKyc, APROBADO (+10 more)

### Community 53 - "admin copy/presentation/screens/ConfimacionCompra.tsx"
Cohesion: 0.15
Nodes (11): ConfimacionCompra(), demoPayments, formatDate(), PageSize, PaymentRequest, PaymentStatus, PaymentStatusFilter, PaymentTypeFilter (+3 more)

### Community 54 - "Architecture Decision Records (ADR)"
Cohesion: 0.20
Nodes (10): ADR-001 — Dos apps independientes (sin monorepo contracts), ADR-002 — Clean Architecture pragmática en Spring, ADR-003 — Features por capas en frontend, ADR-004 — Frontera API = DTOs duales (+ OpenAPI futuro), ADR-005 — CQRS ligero, ADR-006 — Auth JWT Bearer único, ADR-007 — Red como closure table, ADR-008 — Persistencia Hibernate ddl-auto (transitorio) (+2 more)

### Community 55 - "usuarioApi.ts"
Cohesion: 0.25
Nodes (12): FiltroUsuariosDto, UsuarioActualDto, UsuarioDto, Usuario, UsuarioActual, mapUsuarioActualDto(), mapUsuarioDto(), obtenerUsuarioActual() (+4 more)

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

### Community 61 - "SupportTicket"
Cohesion: 0.17
Nodes (3): SupportAssignment, SupportAssignmentRepository, SupportTicket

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

### Community 66 - "react-redux"
Cohesion: 0.25
Nodes (6): react-dom@^19.3.1, react-redux@^9.3.1, ApiErrorToast(), store, react-dom, react-redux

### Community 67 - "vite.svg"
Cohesion: 0.42
Nodes (9): Blurred gradient ellipses, Vite brand, Cyan glow accents (#00c2ff), Dark-mode aware parenthesis fill, Lilac soft highlights (#eee6ff), Vite logo, Flanking parentheses, Purple brand fill (#9135ff / #8900ff) (+1 more)

### Community 68 - "CrearTicketUseCase.java"
Cohesion: 0.14
Nodes (11): CrearTicketRequest, MessageType, SYSTEM, TEXT, TicketPriority, HIGH, LOW, MEDIUM (+3 more)

### Community 69 - "UsuarioController.java"
Cohesion: 0.13
Nodes (9): UsuarioController, PerfilDto, UsuarioDto, PerfilMapper, UsuarioMapper, GetAllUsuariosQuery, GetRedQuery, GetUsuarioActualQuery (+1 more)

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

### Community 80 - "SupportErrors"
Cohesion: 0.22
Nodes (9): SupportErrors, ACCESO_DENEGADO, ARCHIVO_INVALIDO, CATEGORIA_INACTIVA, CATEGORIA_NO_ENCONTRADA, MENSAJE_NO_ENCONTRADO, TICKET_CERRADO, TICKET_NO_ENCONTRADO (+1 more)

### Community 82 - "SolicitudRetiro"
Cohesion: 0.24
Nodes (3): AprobarSolicitudRetiroUseCase, SolicitudRetiro, SolicitudRetiroRepository

### Community 83 - "org.springframework.web.bind.annotation.RequestMapping"
Cohesion: 0.11
Nodes (14): TransferenciaController, AuthController, AuthRequest, JwtResponse, AuthSucces, LOGIN_EXITOSO, OPERACION_EXITOSA, PERFIL_COMPLETADO (+6 more)

### Community 84 - "org.springframework.data.jpa.repository.JpaRepository"
Cohesion: 0.08
Nodes (10): WalletRepository, TransaccionRepository, PerfilRepository, RedRepository, RedService, RelacionRed, RelacionRedId, UsuarioRepository (+2 more)

### Community 85 - "Base de datos — Persistencia JPA"
Cohesion: 0.50
Nodes (4): Base de datos — Persistencia JPA, Modelo actual (Identidad), Reglas para agentes, Variables

### Community 91 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, babel-plugin-react-compiler@^1.0.0, @types/babel__core@^7.20.5, @types/node@^24.19.2, @types/react-dom@^19.3.0, typescript@~6.0.3, babel-plugin-react-compiler, @types/babel__core (+3 more)

### Community 161 - "index.ts"
Cohesion: 0.19
Nodes (12): react@^19.3.1, UsuariosScreen(), UsuariosScreen(), obtenerRed, useRed(), niveles, RedScreen(), obtenerUsuarios (+4 more)

### Community 162 - "ConceptoTransaccion"
Cohesion: 0.22
Nodes (8): ConceptoTransaccion, DEPOSITO, PAGO_DIVIDENDO, PAGO_FACTURA, PAGO_INTERES_COMPUESTO, RETIRO_WALLET_COMISION, RETIRO_WALLET_DIVIDENDO, TRANSFERENCIA_INTERNA

### Community 163 - "package.json"
Cohesion: 0.22
Nodes (8): @babel/core@^7.29.7, @types/react@^19.3.0, name, private, type, version, @babel/core, @types/react

### Community 164 - "redApi.ts"
Cohesion: 0.53
Nodes (4): RedUsuarioDto, RedUsuario, mapRedUsuarioDto(), obtenerRed()

### Community 165 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, axios@^1.21.1, qrcode.react@^4.2.0, @reduxjs/toolkit@^2.15.0, tailwindcss@^4.3.5, axios, qrcode.react, tailwindcss

### Community 166 - "AuthErrors"
Cohesion: 0.29
Nodes (6): AuthErrors, CREDENCIALES_INVALIDAS, EMAIL_Y_PASSWORD_REQUERIDOS, USUARIO_CORREO_YA_EXISTE, USUARIO_NO_ENCONTRADO, USUARIO_YA_EXISTE

### Community 168 - "FacturaErrors"
Cohesion: 0.33
Nodes (5): FacturaErrors, FACTURA_NO_ENCONTRADA, FACTURA_NO_PENDIENTE, PAGO_PROPIA_FACTURA, SALDO_INSUFICIENTE

### Community 169 - "TipoTransaccion"
Cohesion: 0.29
Nodes (6): TipoTransaccion, EGRESO_TRANSFERENCIA, INGRESO, INGRESO_BONO, INGRESO_TRANSFERENCIA, RETIRO

### Community 171 - "vite.config.ts"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.3.5, vite@^6.4.1, @vitejs/plugin-react@^4.7.0, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 172 - "WalletErrors"
Cohesion: 0.50
Nodes (3): WalletErrors, WALLET_NO_ENCONTRADA, WALLET_NO_PERTENECE_AL_USUARIO

### Community 173 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **140 isolated node(s):** `TIPO0`, `TIPO1`, `TIPO2`, `TIPO3`, `TIPO4` (+135 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 591 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **99 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `SupportErrors` connect `SupportErrors` to `lombok.AllArgsConstructor`, `AppError`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **What connects `TIPO0`, `TIPO1`, `TIPO2` to the rest of the system?**
  _140 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend Auth UI` be split into smaller, more focused modules?**
  _Cohesion score 0.12701612903225806 - nodes in this community are weakly interconnected._
- **Why does `AuthService` connect `AuthService` to `lombok.AllArgsConstructor`, `AppException`, `CrearTicketUseCase.java`, `UsuarioController.java`, `KycFile`, `Usuario`, `Spring Security Config`, `UsuarioService`, `JwtAuthenticationFilter.java`, `org.springframework.transaction.annotation.Transactional`, `LoginUseCase.java`, `SupportMapper.java`, `org.springframework.data.domain.Page`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `API Client Base` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._
- **Why does `Usuario` connect `Usuario` to `FiltroDto`, `UsuarioService.java`, `lombok.AllArgsConstructor`, `AppException`, `lombok.NoArgsConstructor`, `UsuarioController.java`, `KycFile`, `UsuarioService`, `WalletErrors`, `lombok.Data`, `AuthService`, `LoginUseCase.java`, `org.springframework.transaction.annotation.Transactional`, `Factura`, `SolicitudRetiro`, `org.springframework.data.jpa.repository.JpaRepository`, `JWT Auth Filter`, `org.springframework.data.domain.Page`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `Kayro Brand Assets` be split into smaller, more focused modules?**
  _Cohesion score 0.06386066763425254 - nodes in this community are weakly interconnected._