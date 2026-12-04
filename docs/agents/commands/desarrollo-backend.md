# Comando: `desarrollo-backend`

**Invocación:** `desarrollo backend …`, `comando backend …`, `/desarrollo-backend …`  
**Alcance:** API Spring + dominio + aplicación.  
**No hacer:** páginas React (salvo que el usuario diga fullstack).

## Lecturas previas

- [backend.md](../../architecture/backend.md)
- [contracts.md](../../contracts/contracts.md)
- [schema.md](../../database/schema.md)
- Feature espejo: `identidad` (`LoginUseCase`, `RegisterUseCase`, `UsuarioController`)

## Orden de implementación (obligatorio)

```text
1. Domain          → entity, enums, repository, service (si aplica)
2. Persistencia    → impacto JPA / índices (ver jpa-persistencia)
3. Application     → DTO + Mapper + UseCase | Query
4. Presentation    → Controller @RestController
5. Security        → whitelist en SecurityConfig si es público
6. Errores         → AppError + AppException
7. Frontend types  → avisar o alinear DTOs TS si el contrato cambió
```

## Plantilla

Copiar el patrón de:

- `backend/.../aplication/identidad/`
- `backend/.../domain/identidad/usuario|perfil|red|auth/`

## Reglas duras

- Controllers: parse → useCase/query → `ApiResponseWrapper`
- No devolver entidades JPA al cliente
- Paquete de aplicación: `com.kayro.aplication` (mantener spelling)
- Prefijo `/api`
- Roles: `ROLE_USUARIO`, `ROLE_ADMINISTRADOR`

## Verificación

```bash
cd backend && ./mvnw spring-boot:run
# ejercitar endpoints con envelope { success, data, message, codeError }
```

## Salida

- Endpoints añadidos/cambiados
- Archivos por capa
- Cambios de esquema (si los hay)
- Cómo probar (método, path, body ejemplo)
