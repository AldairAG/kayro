# Arquitectura — Visión general

Kayro es una aplicación de **red / membresía** (auth JWT, perfiles, red de referidos con closure table, paneles usuario/admin). El repositorio tiene **dos aplicaciones independientes** (sin monorepo pnpm ni paquete de contratos compartido):

```text
kayro/
├── frontend/          # React 19 + Vite + Redux Toolkit + Tailwind v4
├── backend/           # Spring Boot + JPA + PostgreSQL + Spring Security
├── docker-compose.yml
└── ARCHITECTURE.md
```

## Stack

| Área | Tecnología |
|------|------------|
| Frontend | React 19, Vite 6, TypeScript, Redux Toolkit, React Router, Tailwind CSS v4, Axios |
| Backend | Java 19, Spring Boot, Spring Web, Spring Data JPA, Spring Security, jjwt, PostgreSQL |
| Contratos | DTOs Java (`aplication/.../dto`) + DTOs TypeScript locales por feature |
| Deploy | Docker Compose (backend `:8080`, frontend nginx `:80/:443`) |

## Scripts principales

```bash
# Frontend
cd frontend && npm run dev
cd frontend && npm run build

# Backend
cd backend && ./mvnw spring-boot:run
cd backend && ./mvnw package

# Stack
docker compose up -d --build
```

## Principios vigentes

1. **Clean Architecture pragmática** en backend: `domain` + `aplication` (use cases/queries/controllers) + cross-cutting (`config`, `security`, `middleware`, `helpers`).
2. **Features por dominio** en frontend (`domain` / `application` / `infrastructure` / `presentation` / `store`).
3. **Sin paquete contracts compartido**: sincronizar DTOs Java ↔ TypeScript de forma consciente (OpenAPI como evolución).
4. **CQRS ligero**: escritura = `*UseCase`; lectura = `*Query`.
5. **DI de Spring** (constructores + `@Service` / `@RestController`); no factories Express.
6. Envelope uniforme `ApiResponseWrapper` (`success`, `data`, `message`, `codeError`).

## Flujo de una petición (escritura)

```text
UI → Hook → Thunk → *Api → ApiBase (Axios)
  → JwtAuthenticationFilter → Controller
  → UseCase → Domain Service → JpaRepository → PostgreSQL
  → Mapper → ApiResponseWrapper → Redux → UI
```

## Documentación relacionada

- [Backend](./backend.md)
- [Frontend](./frontend.md)
- [Contratos](../contracts/contracts.md)
- [Persistencia](../database/schema.md)
- [ADRs](../decisions/architecture-decisions.md)
- Fuente completa: [`ARCHITECTURE.md`](../../ARCHITECTURE.md)
