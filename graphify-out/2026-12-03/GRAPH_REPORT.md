# Graph Report - kayro  (2026-12-03)

## Corpus Check
- 119 files · ~23,297 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 6, .properties 2, .cmd 1)

## Summary
- 860 nodes · 1713 edges · 53 communities (27 shown, 26 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 70 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ccc28e25`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Frontend Auth UI
- API Client Base
- Frontend Dependencies
- Kayro Brand Assets
- Architecture Concepts
- Auth Error Codes
- Auth Screen Layout
- Perfil Red Repositories
- JPA Domain Entities
- Docker Compose Stack
- Spring Security Config
- Usuario Controller API
- User List Filtering
- Auth Login Controller
- Frontend Perfil Layer
- TS App Compiler Options
- TS Node Compiler Options
- GitHub Deploy Workflow
- Backend DTO Mappers
- JWT Auth Filter
- Payment Confirmation UI
- File Storage Service
- Favicon Brand Mark
- Social Icon Sprite
- Auth Service JWT
- JWT Helper Utils
- Frontend README Tooling
- WebSocket STOMP Config
- JWT Helper Imports
- Vite Logo Asset
- Hero Visual Asset
- Frontend Red Network
- Auth Success Messages
- Frontend Index Shell
- React Logo Asset
- Vite React Plugins
- TipoRango Enum
- Spring Boot Entry
- Spring Boot Tests
- TSConfig Project Refs
- Red Depth Query
- Change Password UseCase
- Register Referral UseCase
- Update Profile Image
- Perfil Service
- Maven Kayro Module

## God Nodes (most connected - your core abstractions)
1. `Usuario` - 40 edges
2. `ApiBase` - 25 edges
3. `ApiResponseWrapper` - 22 edges
4. `UsuarioDto` - 20 edges
5. `FiltroDto` - 20 edges
6. `JwtHelper` - 20 edges
7. `react` - 20 edges
8. `UsuarioService` - 19 edges
9. `Backend` - 17 edges
10. `Frontend` - 16 edges

## Surprising Connections (you probably didn't know these)
- `AuthController` --references--> `RegisterUseCase`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/identidad/controller/AuthController.java → backend/src/main/java/com/kayro/aplication/identidad/usecase/RegisterUseCase.java
- `UsuarioDto` --references--> `Rol`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/identidad/dto/UsuarioDto.java → backend/src/main/java/com/kayro/domain/identidad/usuario/enums/Rol.java
- `UsuarioDto` --references--> `TipoRango`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/identidad/dto/UsuarioDto.java → backend/src/main/java/com/kayro/domain/identidad/usuario/enums/TipoRango.java
- `LoginUseCase` --references--> `JwtHelper`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/identidad/usecase/LoginUseCase.java → backend/src/main/java/com/kayro/helpers/JwtHelper.java
- `RegisterUseCase` --references--> `JwtHelper`  [EXTRACTED]
  backend/src/main/java/com/kayro/aplication/identidad/usecase/RegisterUseCase.java → backend/src/main/java/com/kayro/helpers/JwtHelper.java

## Import Cycles
- None detected.

## Communities (53 total, 26 thin omitted)

### Community 0 - "Frontend Auth UI"
Cohesion: 0.05
Nodes (50): LoginCredentials, loginUser, RegisterCredentials, registerUser, AuthRequestDto, AuthResponseDto, AuthSessionDto, LoginRequestDto (+42 more)

### Community 1 - "API Client Base"
Cohesion: 0.08
Nodes (19): api, API_ERROR_EVENT, ApiBase, apiBase, ApiErrorNotification, ApiErrorPayload, getApiErrorNotification(), isApiErrorPayload() (+11 more)

### Community 2 - "Frontend Dependencies"
Cohesion: 0.05
Nodes (53): dependencies, axios@^1.21.1, react@^19.3.1, react-dom@^19.3.1, react-redux@^9.3.1, react-router-dom@^7.18.7, @reduxjs/toolkit@^2.15.0, tailwindcss@^4.3.5 (+45 more)

### Community 3 - "Kayro Brand Assets"
Cohesion: 0.09
Nodes (17): Header(), HeaderProps, AdminView, SidebarAdmin(), SidebarAdminProps, SidebarUsuario(), SidebarUsuarioProps, UsuarioView (+9 more)

### Community 4 - "Architecture Concepts"
Cohesion: 0.06
Nodes (35): Access Token, ApiResponse, AutenticacionMiddleware, Axios, Backend, ErrorMiddleware, Express, Frontend (+27 more)

### Community 5 - "Auth Error Codes"
Cohesion: 0.07
Nodes (14): AuthErrors, CREDENCIALES_INVALIDAS, EMAIL_Y_PASSWORD_REQUERIDOS, USUARIO_CORREO_YA_EXISTE, USUARIO_NO_ENCONTRADO, USUARIO_YA_EXISTE, UsuarioErrors, USUARIO_NO_ENCONTRADO (+6 more)

### Community 6 - "Auth Screen Layout"
Cohesion: 0.18
Nodes (12): AuthLayout(), AuthLayoutProps, AuthField(), AuthFieldProps, AuthScreen(), AuthView, ForgotPasswordScreen(), LoginScreen() (+4 more)

### Community 8 - "JPA Domain Entities"
Cohesion: 0.12
Nodes (3): Perfil, RelacionRed, Usuario

### Community 9 - "Docker Compose Stack"
Cohesion: 0.08
Nodes (26): VITE_API_BASE_URL, build, environment, networks, ports, restart, args, context (+18 more)

### Community 11 - "Usuario Controller API"
Cohesion: 0.15
Nodes (4): PerfilDto, UsuarioDto, PerfilMapper, UsuarioMapper

### Community 13 - "Auth Login Controller"
Cohesion: 0.27
Nodes (3): AuthController, JwtResponse, LoginUseCase

### Community 14 - "Frontend Perfil Layer"
Cohesion: 0.22
Nodes (10): actualizarPerfil, ActualizarPerfilDto, PerfilDto, UsuarioPerfilDto, Perfil, PerfilFormValues, mapUsuarioDtoToPerfil(), actualizarPerfil() (+2 more)

### Community 15 - "TS App Compiler Options"
Cohesion: 0.20
Nodes (13): App(), AppRoutes(), handleLogout(), AuthenticationRoute(), AuthView, UsuariosScreen(), clearStoredAuthToken(), navigate() (+5 more)

### Community 16 - "TS Node Compiler Options"
Cohesion: 0.06
Nodes (37): Acceso | Kayro, Kayro, lang=es, /src/main.tsx, div#root, theme-color #102b49, Babel plugin (React Compiler), ESLint (+29 more)

### Community 17 - "GitHub Deploy Workflow"
Cohesion: 0.12
Nodes (16): runs-on, steps, jobs, deploy, name, on, push, branches (+8 more)

### Community 18 - "Backend DTO Mappers"
Cohesion: 0.22
Nodes (8): AuthRequest, Rol, ADMINISTRADOR, USUARIO, TipoRango, RANGO_0, RANGO_1, RANGO_2

### Community 20 - "Payment Confirmation UI"
Cohesion: 0.15
Nodes (11): ConfimacionCompra(), demoPayments, formatDate(), PageSize, PaymentRequest, PaymentStatus, PaymentStatusFilter, PaymentTypeFilter (+3 more)

### Community 22 - "Favicon Brand Mark"
Cohesion: 0.24
Nodes (11): alpha mask clipped to mark, blurred ellipse glow overlays, cyan accent glows (#47bfff), deep purple glow (#7e14ff), angular geometric brand mark, holographic purple-to-cyan look, lavender soft highlights (#ede6ff), site favicon (+3 more)

### Community 23 - "Social Icon Sprite"
Cohesion: 0.44
Nodes (11): Bluesky icon (#bluesky-icon), brand social media icons, Discord icon (#discord-icon), Documentation icon (#documentation-icon), near-black fill #08060d, GitHub icon (#github-icon), Social profile icon (#social-icon), purple stroke #aa3bff (+3 more)

### Community 24 - "Auth Service JWT"
Cohesion: 0.26
Nodes (8): UsuarioController, GetAllUsuariosQuery, GetRedQuery, EditarPerfilUseCase, RegisterUseCase, AuthService, RedService, UsuarioService

### Community 26 - "Frontend README Tooling"
Cohesion: 0.40
Nodes (9): solid black background, Kayro brand, global connectivity theme, stylized Earth globe, halftone-dot oceans, KAYRO logo / brand mark, metallic emerald-to-lime green, orbiting metallic swooshes (+1 more)

### Community 28 - "WebSocket STOMP Config"
Cohesion: 0.29
Nodes (5): capabilities, LandingPage(), LandingPageProps, menu, positions

### Community 29 - "JWT Helper Imports"
Cohesion: 0.33
Nodes (3): LicenciasScreen(), ParticipationPack, participationPacks

### Community 30 - "Vite Logo Asset"
Cohesion: 0.42
Nodes (9): Blurred gradient ellipses, Vite brand, Cyan glow accents (#00c2ff), Dark-mode aware parenthesis fill, Lilac soft highlights (#eee6ff), Vite logo, Flanking parentheses, Purple brand fill (#9135ff / #8900ff) (+1 more)

### Community 31 - "Hero Visual Asset"
Cohesion: 0.44
Nodes (8): Solid black background, Dashed vertical connecting lines, Hero visual, Isometric stacked platforms, Layer stack platform motif, Purple crystalline glow, Solid glowing bottom slab, Wireframe top layer

### Community 33 - "Auth Success Messages"
Cohesion: 0.25
Nodes (7): AuthSucces, LOGIN_EXITOSO, OPERACION_EXITOSA, PERFIL_COMPLETADO, REGISTRO_EXITOSO, USUARIO_ACTUALIZADO, USUARIO_ELIMINADO

### Community 35 - "React Logo Asset"
Cohesion: 0.54
Nodes (7): Atom motif, Three elliptical atomic orbitals, Central circular nucleus, Cyan fill (#00D8FF), Iconify logos mark, React brand / technology mark, React logo

## Ambiguous Edges - Review These
- `Backend` → `Springboot`  [AMBIGUOUS]
  ARCHITECTURE.md · relation: references
- `Express` → `Springboot`  [AMBIGUOUS]
  ARCHITECTURE.md · relation: semantically_similar_to

## Knowledge Gaps
- **50 isolated node(s):** `com:kayro`, `USUARIO_YA_EXISTE`, `USUARIO_CORREO_YA_EXISTE`, `USUARIO_NO_ENCONTRADO`, `CREDENCIALES_INVALIDAS` (+45 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 282 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Auth Screen Layout` to `Frontend Auth UI`, `API Client Base`, `Frontend Dependencies`, `Kayro Brand Assets`, `Frontend Perfil Layer`, `TS App Compiler Options`, `Payment Confirmation UI`, `JWT Helper Imports`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `com:kayro`, `USUARIO_YA_EXISTE`, `USUARIO_CORREO_YA_EXISTE` to the rest of the system?**
  _50 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend Auth UI` be split into smaller, more focused modules?**
  _Cohesion score 0.05005107252298264 - nodes in this community are weakly interconnected._
- **Why does `ApiBase` connect `API Client Base` to `Frontend Auth UI`, `Frontend Perfil Layer`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `API Client Base` be split into smaller, more focused modules?**
  _Cohesion score 0.07770582793709528 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Backend` and `Springboot`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `Express` and `Springboot`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._