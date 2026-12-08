# Graph Report - kayro  (2026-12-08)

## Corpus Check
- 336 files · ~60,895 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: (none) 6, .wsd 5, .properties 2)

## Summary
- 2008 nodes · 5628 edges · 178 communities (78 shown, 100 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 212 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `05c98bfc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend Auth UI
- ApiBase
- package.json
- Kayro Brand Assets
- Architecture Concepts
- ApiResponseWrapper
- AuthScreen.tsx
- solicitudCompraPaqueteAdminApi.ts
- Usuario.java
- Spring Security Config
- KycVerificationCard.tsx
- HistorialScreen.tsx
- SoporteAdminScreen.tsx
- AgregarMensajeUseCase.java
- PagarFacturaUseCase.java
- TS Node Compiler Options
- JwtAuthenticationFilter.java
- org.springframework.data.domain.Page
- JWT Auth Filter
- AppException
- main.tsx
- Favicon Brand Mark
- Social Icon Sprite
- useSoporte.ts
- useFacturas.ts
- useTransferencias.ts
- org.springframework.transaction.annotation.Transactional
- environment
- AppError
- with
- Hero Visual Asset
- supportApi.ts
- useSolicitudCompraPaquete.ts
- LoginUseCase.java
- Usuario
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
- adminRetiros.slice.ts
- vite.svg
- RetiroScreen
- FiltroDto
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
- KAYRO_transparente.webp
- UsuarioDto
- RelacionRed
- GetHistorialTransaccionesByCurrentUserQuery.java
- GetHistorialTransaccionesByCurrentUserQueryTest.java
- Base de datos — Persistencia JPA
- auditoria-seguridad
- desarrollo-backend
- desarrollo-dtos
- desarrollo-frontend
- desarrollo-fullstack
- lombok.Data
- allowBuilds
- jpa-persistencia
- redisenar
- testing
- preflight.md
- SoporteAdminScreen.tsx
- ActualizarKycFileUseCase.java
- adminSoporte.slice.ts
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
- FacturaScreen.tsx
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
- perfil.slice.ts
- .handleAppException
- react
- SupportErrors
- dependencies
- Licencias.tsx
- SidebarAdminProps
- redApi.ts
- AuthSucces
- AuthErrors
- lombok.AllArgsConstructor
- LoginScreenProps
- vite.config.ts
- scripts

## God Nodes (most connected - your core abstractions)
1. `Usuario` - 74 edges
2. `ApiResponseWrapper` - 59 edges
3. `AppException` - 56 edges
4. `AuthService` - 49 edges
5. `@reduxjs/toolkit` - 45 edges
6. `react` - 38 edges
7. `ApiBase` - 34 edges
8. `SupportTicket` - 33 edges
9. `Wallet` - 29 edges
10. `RootState` - 29 edges

## Surprising Connections (you probably didn't know these)
- `obtenerMisTickets()` --indirect_call--> `mapSupportTicketDto()`  [INFERRED]
  frontend/src/features/support/infrastructure/supportApi.ts → frontend/src/features/support/infrastructure/support.mapper.ts
- `SolicitudCompraPaquete` --references--> `TipoPaquete`  [EXTRACTED]
  backend/src/main/java/com/kayro/domain/financiero/solicitud/SolicitudCompraPaquete.java → backend/src/main/java/com/kayro/domain/financiero/paquetes/enums/TipoPaquete.java
- `SolicitudCompraPaquete` --inherits--> `Solicitud`  [EXTRACTED]
  backend/src/main/java/com/kayro/domain/financiero/solicitud/SolicitudCompraPaquete.java → backend/src/main/java/com/kayro/domain/financiero/solicitud/Solicitud.java
- `SolicitudCompraPaquete` --references--> `Usuario`  [EXTRACTED]
  backend/src/main/java/com/kayro/domain/financiero/solicitud/SolicitudCompraPaquete.java → backend/src/main/java/com/kayro/domain/identidad/usuario/Usuario.java
- `SolicitudCompraPaqueteRequest` --references--> `TipoPaquete`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/financiero/dto/SolicitudCompraPaqueteRequest.java → backend/src/main/java/com/kayro/domain/financiero/paquetes/enums/TipoPaquete.java

## Import Cycles
- None detected.

## Communities (178 total, 100 thin omitted)

### Community 0 - "Frontend Auth UI"
Cohesion: 0.15
Nodes (17): LoginCredentials, loginUser, RegisterCredentials, registerUser, AuthRequestDto, AuthResponseDto, AuthSessionDto, LoginRequestDto (+9 more)

### Community 1 - "ApiBase"
Cohesion: 0.09
Nodes (14): api, ApiBase, ApiErrorPayload, getApiErrorNotification(), isApiErrorPayload(), isPublicRoute(), PUBLIC_ROUTES, storage (+6 more)

### Community 2 - "package.json"
Cohesion: 0.09
Nodes (31): devDependencies, @babel/core@^7.29.7, babel-plugin-react-compiler@^1.0.0, eslint@^10.14.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.7, globals@^17.13.0 (+23 more)

### Community 3 - "Kayro Brand Assets"
Cohesion: 0.09
Nodes (27): AppRoutes(), handleLogout(), AuthenticationRoute(), AuthView, Header(), HeaderProps, AdminView, SidebarAdmin() (+19 more)

### Community 4 - "Architecture Concepts"
Cohesion: 0.04
Nodes (47): 10. Recursos y Referencias, 1. Visión General del Workspace, 2.1 Stack Tecnológico, 2.2 Estructura de Carpetas, 2.3 Gestión de Estado (Redux Toolkit), 2.4 Routing, 2.5 Estilos y marca, 2.6 Cliente HTTP (`ApiBase`) (+39 more)

### Community 5 - "ApiResponseWrapper"
Cohesion: 0.10
Nodes (9): FacturaController, TransferenciaController, HistorialController, AuthController, KycFileController, SistemaController, SupportCategoryController, SupportMessageController (+1 more)

### Community 6 - "AuthScreen.tsx"
Cohesion: 0.10
Nodes (15): AuthLayout(), AuthLayoutProps, AuthField(), AuthFieldProps, AuthScreen(), AuthScreenProps, AuthView, ForgotPasswordScreen() (+7 more)

### Community 7 - "solicitudCompraPaqueteAdminApi.ts"
Cohesion: 0.10
Nodes (33): ObtenerSolicitudesArgs, obtenerSolicitudesCompraPaquete, aprobarSolicitudCompraPaquete, rechazarSolicitudCompraPaquete, EstadoSolicitud, PageMetadataDto, SolicitudCompraPaqueteDto, SolicitudesPageDto (+25 more)

### Community 11 - "KycVerificationCard.tsx"
Cohesion: 0.16
Nodes (9): acceptedTypes, DocumentErrors, DocumentId, DocumentNames, documents, KycVerificationCard(), PerfilForm(), usePerfil() (+1 more)

### Community 12 - "HistorialScreen.tsx"
Cohesion: 0.10
Nodes (30): obtenerHistorialTransacciones, ConceptoTransaccion, HistorialPageDto, HistorialPageMetadataDto, HistorialQueryDto, LocalDateTimeDto, TipoTransaccion, TipoWallet (+22 more)

### Community 13 - "SoporteAdminScreen.tsx"
Cohesion: 0.10
Nodes (25): allowedTransitions, EMPTY_TICKETS, priorityLabels, statusLabels, TicketComposer, TicketStatusDraft, adjuntarArchivo, AdjuntarArchivoArgs (+17 more)

### Community 14 - "AgregarMensajeUseCase.java"
Cohesion: 0.14
Nodes (7): AgregarMensajeRequest, SupportAttachmentDto, SupportMessageDto, MessageType, SYSTEM, TEXT, SupportMessage

### Community 15 - "PagarFacturaUseCase.java"
Cohesion: 0.05
Nodes (28): CrearFacturaRequest, FacturaDto, FacturaMapper, Factura, FacturaRepository, TipoPaquete, TIPO0, TIPO1 (+20 more)

### Community 16 - "TS Node Compiler Options"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 18 - "org.springframework.data.domain.Page"
Cohesion: 0.06
Nodes (33): SolicitudRetiroController, SolicitudRetiroDto, SolicitudRetiroRequest, SolicitudRetiroMapper, GetSolicitudesRetiroQuery, AprobarSolicitudRetiroUseCase, CrearSolicitudRetiroUseCase, RechazarSolicitudRetiroUseCase (+25 more)

### Community 20 - "AppException"
Cohesion: 0.15
Nodes (11): ActualizarCategoriaRequest, CrearCategoriaRequest, SupportCategoryDto, SupportMapper, GetCategoriasActivasQuery, ActualizarCategoriaUseCase, CrearCategoriaUseCase, SupportCategory (+3 more)

### Community 21 - "main.tsx"
Cohesion: 0.28
Nodes (6): API_ERROR_EVENT, ApiErrorNotification, App(), ApiErrorToast(), ToastMessage, store

### Community 22 - "Favicon Brand Mark"
Cohesion: 0.24
Nodes (11): alpha mask clipped to mark, blurred ellipse glow overlays, cyan accent glows (#47bfff), deep purple glow (#7e14ff), angular geometric brand mark, holographic purple-to-cyan look, lavender soft highlights (#ede6ff), site favicon (+3 more)

### Community 23 - "Social Icon Sprite"
Cohesion: 0.44
Nodes (11): Bluesky icon (#bluesky-icon), brand social media icons, Discord icon (#discord-icon), Documentation icon (#documentation-icon), near-black fill #08060d, GitHub icon (#github-icon), Social profile icon (#social-icon), purple stroke #aa3bff (+3 more)

### Community 24 - "useSoporte.ts"
Cohesion: 0.15
Nodes (14): obtenerCategoriasSoporte, obtenerDetalleTicket, obtenerMisTickets, AgregarMensajeArgs, crearTicket, AgregarMensajeRequestDto, CrearTicketRequestDto, SupportCategory (+6 more)

### Community 25 - "useFacturas.ts"
Cohesion: 0.17
Nodes (19): obtenerMisFacturas, crearFactura, pagarFactura, CrearFacturaRequestDto, EstadoFactura, FacturaDto, PagarFacturaRequestDto, TipoPaqueteFactura (+11 more)

### Community 26 - "useTransferencias.ts"
Cohesion: 0.15
Nodes (18): transferirInterno, TipoWalletTransferencia, TransferenciaDto, TransferenciaRequestDto, Transferencia, mapDate(), mapTransferenciaDto(), transferir() (+10 more)

### Community 27 - "org.springframework.transaction.annotation.Transactional"
Cohesion: 0.18
Nodes (10): SolicitudCompraPaqueteController, SolicitudCompraPaqueteDto, SolicitudCompraPaqueteRequest, SolicitudCompraPaqueteMapper, GetSolicitudesCompraPaqueteByCurrentUserQuery, GetSolicitudesCompraPaqueteQuery, AprobarSolicitudCompraPaqueteUseCase, CrearSolicitudCompraPaqueteUseCase (+2 more)

### Community 28 - "environment"
Cohesion: 0.08
Nodes (26): VITE_API_BASE_URL, build, environment, networks, ports, restart, args, context (+18 more)

### Community 29 - "AppError"
Cohesion: 0.11
Nodes (22): FacturaErrors, FACTURA_NO_ENCONTRADA, FACTURA_NO_PENDIENTE, PAGO_PROPIA_FACTURA, SALDO_INSUFICIENTE, SolicitudCompraPaqueteErrors, SOLICITUD_NO_ENCONTRADA, SOLICITUD_NO_PENDIENTE (+14 more)

### Community 30 - "with"
Cohesion: 0.12
Nodes (16): runs-on, steps, jobs, deploy, name, on, push, branches (+8 more)

### Community 31 - "Hero Visual Asset"
Cohesion: 0.44
Nodes (8): Solid black background, Dashed vertical connecting lines, Hero visual, Isometric stacked platforms, Layer stack platform motif, Purple crystalline glow, Solid glowing bottom slab, Wireframe top layer

### Community 32 - "supportApi.ts"
Cohesion: 0.17
Nodes (23): apiBase, cambiarEstadoTicketAdmin(), obtenerTicketsAdmin(), CambiarEstadoTicketRequestDto, LocalDateTimeDto, SupportAssignmentDto, SupportAttachmentDto, SupportCategoryDto (+15 more)

### Community 33 - "useSolicitudCompraPaquete.ts"
Cohesion: 0.20
Nodes (16): obtenerMisSolicitudes, crearSolicitudCompraPaquete, EstadoSolicitud, SolicitudCompraPaqueteDto, SolicitudCompraPaqueteRequestDto, TipoPaquete, SolicitudCompraPaquete, mapFechaSolicitud() (+8 more)

### Community 35 - "Usuario"
Cohesion: 0.10
Nodes (16): TransferenciaDto, TransferenciaRequest, TransferenciaMapper, JwtResponse, TipoWallet, WALLET_COMISION, WALLET_DIVIDENDO, Wallet (+8 more)

### Community 36 - "Vite React Plugins"
Cohesion: 0.20
Nodes (9): Acceso | Kayro, Kayro, lang=es, /src/main.tsx, div#root, theme-color #102b49, Expanding the ESLint configuration, React Compiler (+1 more)

### Community 39 - "KycFile"
Cohesion: 0.12
Nodes (16): KycFileDto, SaveFile, KycFileMapper, FindKycFileByCurrentUser, FindKycFileByEstado, EstadoKyc, APROBADO, PENDIENTE (+8 more)

### Community 53 - "admin copy/presentation/screens/ConfimacionCompra.tsx"
Cohesion: 0.15
Nodes (11): ConfimacionCompra(), demoPayments, formatDate(), PageSize, PaymentRequest, PaymentStatus, PaymentStatusFilter, PaymentTypeFilter (+3 more)

### Community 54 - "Architecture Decision Records (ADR)"
Cohesion: 0.20
Nodes (10): ADR-001 — Dos apps independientes (sin monorepo contracts), ADR-002 — Clean Architecture pragmática en Spring, ADR-003 — Features por capas en frontend, ADR-004 — Frontera API = DTOs duales (+ OpenAPI futuro), ADR-005 — CQRS ligero, ADR-006 — Auth JWT Bearer único, ADR-007 — Red como closure table, ADR-008 — Persistencia Hibernate ddl-auto (transitorio) (+2 more)

### Community 55 - "usuarioApi.ts"
Cohesion: 0.24
Nodes (13): obtenerUsuarios, FiltroUsuariosDto, UsuarioActualDto, UsuarioDto, Usuario, UsuarioActual, mapUsuarioActualDto(), mapUsuarioDto() (+5 more)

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
Cohesion: 0.09
Nodes (19): SupportTicketController, CambiarEstadoTicketRequest, CrearTicketRequest, SupportTicketDto, GetTicketsAdminQuery, CambiarEstadoTicketUseCase, TicketPriority, HIGH (+11 more)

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

### Community 66 - "adminRetiros.slice.ts"
Cohesion: 0.07
Nodes (48): obtenerSolicitudesRetiroAdmin, aprobarSolicitudRetiroAdmin, rechazarSolicitudRetiroAdmin, AccionSolicitudRetiro, AccionSolicitudRetiroArgs, ObtenerSolicitudesRetiroArgs, SolicitudesRetiroPageDto, SolicitudesRetiroPageMetadataDto (+40 more)

### Community 67 - "vite.svg"
Cohesion: 0.42
Nodes (9): Blurred gradient ellipses, Vite brand, Cyan glow accents (#00c2ff), Dark-mode aware parenthesis fill, Lilac soft highlights (#eee6ff), Vite logo, Flanking parentheses, Purple brand fill (#9135ff / #8900ff) (+1 more)

### Community 68 - "RetiroScreen"
Cohesion: 0.43
Nodes (4): formatAmount(), formatDate(), RetiroScreen(), walletName()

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

### Community 80 - "KAYRO_transparente.webp"
Cohesion: 0.40
Nodes (9): solid black background, Kayro brand, global connectivity theme, stylized Earth globe, halftone-dot oceans, KAYRO logo / brand mark, metallic emerald-to-lime green, orbiting metallic swooshes (+1 more)

### Community 81 - "UsuarioDto"
Cohesion: 0.17
Nodes (6): PerfilDto, UsuarioDto, PerfilMapper, UsuarioMapper, Perfil, UsuarioMapperTest

### Community 82 - "RelacionRed"
Cohesion: 0.21
Nodes (3): RedRepository, RelacionRed, RelacionRedId

### Community 83 - "GetHistorialTransaccionesByCurrentUserQuery.java"
Cohesion: 0.15
Nodes (4): TransaccionHistorialDto, TransaccionHistorialMapper, HistorialErrors, FILTRO_INVALIDO

### Community 84 - "GetHistorialTransaccionesByCurrentUserQueryTest.java"
Cohesion: 0.10
Nodes (3): GetHistorialTransaccionesByCurrentUserQuery, GetHistorialTransaccionesByCurrentUserQueryTest, KayroApplicationTests

### Community 85 - "Base de datos — Persistencia JPA"
Cohesion: 0.50
Nodes (4): Base de datos — Persistencia JPA, Modelo actual (Identidad), Reglas para agentes, Variables

### Community 91 - "lombok.Data"
Cohesion: 0.11
Nodes (11): PagarFacturaRequest, AuthRequest, PerfilActualDto, UsuarioActualDto, WalletDto, SupportAssignmentDto, InteresCompuesto, Rol (+3 more)

### Community 97 - "SoporteAdminScreen.tsx"
Cohesion: 0.23
Nodes (9): formatDate(), SoporteAdminScreen(), clearSelectedFile(), handleFilterChange(), handlePageChange(), handleReply(), handleRetryAttachment(), loadTickets() (+1 more)

### Community 99 - "adminSoporte.slice.ts"
Cohesion: 0.25
Nodes (12): obtenerTicketsAdmin, sameQuery(), cambiarEstadoTicketAdmin, AdminTicketPageQuery, CambiarEstadoTicketArgs, useSoporteAdmin(), adminSoporteSlice, AdminSoporteState (+4 more)

### Community 147 - "FacturaScreen.tsx"
Cohesion: 0.38
Nodes (3): FacturaScreen(), formatAmount(), formatDate()

### Community 161 - "perfil.slice.ts"
Cohesion: 0.15
Nodes (13): actualizarPerfil, ActualizarPerfilDto, PerfilDto, UsuarioPerfilDto, Perfil, PerfilFormValues, mapUsuarioDtoToPerfil(), actualizarPerfil() (+5 more)

### Community 163 - "react"
Cohesion: 0.21
Nodes (10): UsuariosScreen(), UsuariosScreen(), obtenerRed, useRed(), niveles, RedScreen(), useUsuarios(), AppDispatch (+2 more)

### Community 164 - "SupportErrors"
Cohesion: 0.22
Nodes (9): SupportErrors, ACCESO_DENEGADO, ARCHIVO_INVALIDO, CATEGORIA_INACTIVA, CATEGORIA_NO_ENCONTRADA, MENSAJE_NO_ENCONTRADO, TICKET_CERRADO, TICKET_NO_ENCONTRADO (+1 more)

### Community 165 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, axios@^1.21.1, react@^19.3.1, react-dom@^19.3.1, react-redux@^9.3.1, react-router-dom@^7.18.7, @reduxjs/toolkit@^2.15.0, tailwindcss@^4.3.5 (+3 more)

### Community 166 - "Licencias.tsx"
Cohesion: 0.22
Nodes (5): qrcode.react@^4.2.0, ParticipationPack, participationPacks, LicenciasScreen(), qrcode.react

### Community 169 - "redApi.ts"
Cohesion: 0.32
Nodes (7): RedUsuarioDto, RedUsuario, mapRedUsuarioDto(), obtenerRed(), initialState, redSlice, RedState

### Community 171 - "AuthSucces"
Cohesion: 0.25
Nodes (7): AuthSucces, LOGIN_EXITOSO, OPERACION_EXITOSA, PERFIL_COMPLETADO, REGISTRO_EXITOSO, USUARIO_ACTUALIZADO, USUARIO_ELIMINADO

### Community 172 - "AuthErrors"
Cohesion: 0.29
Nodes (6): AuthErrors, CREDENCIALES_INVALIDAS, EMAIL_Y_PASSWORD_REQUERIDOS, USUARIO_CORREO_YA_EXISTE, USUARIO_NO_ENCONTRADO, USUARIO_YA_EXISTE

### Community 173 - "lombok.AllArgsConstructor"
Cohesion: 0.13
Nodes (25): GetMisFacturasQuery, GetSolicitudesRetiroByCurrentUserQuery, CrearFacturaUseCase, PagarFacturaUseCase, TransferirInternoUseCase, UsuarioController, GetAllUsuariosQuery, GetRedQuery (+17 more)

### Community 176 - "vite.config.ts"
Cohesion: 0.29
Nodes (6): @tailwindcss/vite@^4.3.5, vite@^6.4.1, @vitejs/plugin-react@^4.7.0, @tailwindcss/vite, vite, @vitejs/plugin-react

### Community 177 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **141 isolated node(s):** `ADMINISTRADOR`, `USUARIO`, `SYSTEM`, `TEXT`, `CLOSED` (+136 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 664 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **100 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@reduxjs/toolkit` connect `adminSoporte.slice.ts` to `Frontend Auth UI`, `useSolicitudCompraPaquete.ts`, `package.json`, `adminRetiros.slice.ts`, `perfil.slice.ts`, `dependencies`, `react`, `solicitudCompraPaqueteAdminApi.ts`, `redApi.ts`, `HistorialScreen.tsx`, `SoporteAdminScreen.tsx`, `usuarioApi.ts`, `useSoporte.ts`, `useFacturas.ts`, `useTransferencias.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **What connects `ADMINISTRADOR`, `USUARIO`, `SYSTEM` to the rest of the system?**
  _141 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ApiBase` be split into smaller, more focused modules?**
  _Cohesion score 0.09146341463414634 - nodes in this community are weakly interconnected._
- **Why does `react` connect `AuthScreen.tsx` to `package.json`, `Kayro Brand Assets`, `solicitudCompraPaqueteAdminApi.ts`, `KycVerificationCard.tsx`, `HistorialScreen.tsx`, `SoporteAdminScreen.tsx`, `FacturaScreen.tsx`, `main.tsx`, `useSoporte.ts`, `useFacturas.ts`, `useTransferencias.ts`, `useSolicitudCompraPaquete.ts`, `perfil.slice.ts`, `react`, `dependencies`, `Licencias.tsx`, `admin copy/presentation/screens/ConfimacionCompra.tsx`, `adminRetiros.slice.ts`, `RetiroScreen`, `adminSoporte.slice.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0946969696969697 - nodes in this community are weakly interconnected._
- **Why does `Usuario` connect `Usuario` to `LoginUseCase.java`, `FiltroDto`, `KycFile`, `Usuario.java`, `lombok.Data`, `.getAuthorities`, `lombok.AllArgsConstructor`, `AgregarMensajeUseCase.java`, `PagarFacturaUseCase.java`, `UsuarioDto`, `org.springframework.data.domain.Page`, `RelacionRed`, `JWT Auth Filter`, `AppException`, `org.springframework.transaction.annotation.Transactional`, `AppError`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `Kayro Brand Assets` be split into smaller, more focused modules?**
  _Cohesion score 0.0859465737514518 - nodes in this community are weakly interconnected._