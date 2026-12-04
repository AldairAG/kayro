# Comando: `auditoria-seguridad`

**Invocación:** `auditoria seguridad`, `security audit`, `/auditoria-seguridad`  
**Alcance:** Revisión y remediación segura (hardening). No generar exploits ni PoCs ofensivos.

## Lecturas previas

- [backend.md](../../architecture/backend.md) (auth, security)
- ADR-006 en [architecture-decisions](../../decisions/architecture-decisions.md)

## Checklist

### Auth / sesión

- [ ] Rutas sensibles detrás de `SecurityFilterChain` + JWT
- [ ] Públicos mínimos en `SecurityConfig` (`/api/auth/**`, `/ws/**`, actuator si aplica)
- [ ] Passwords con BCrypt; JWT secret fuera del repo / vía env
- [ ] Expiración `jwt.expiration` razonable

### Validación / datos

- [ ] Entradas validadas (Bean Validation / checks en use case)
- [ ] No se filtran password/hash/tokens en responses DTO
- [ ] Consultas vía JPA/repos (sin concatenar SQL inseguro)

### Config / secretos

- [ ] `DB_*`, `jwt.secret`, SendGrid, master password solo en env
- [ ] Compose/properties de ejemplo sin secretos reales
- [ ] CORS revisado para el entorno

### Frontend

- [ ] Tokens no expuestos en logs de UI
- [ ] Rutas admin vs usuario correctas según rol JWT
- [ ] 401 → logout sin loops

## Procedimiento

1. Preflight + graphify sobre `SecurityConfig`, `JwtAuthenticationFilter`, `JwtHelper`, `ApiBase`.
2. Recorrer checklist; anotar hallazgos con severidad (crítica / media / baja).
3. Remediación solo de hardening/fixes locales pedidos.
4. No proporcionar procedimientos de ataque.

## Salida

- Tabla de hallazgos (severidad, archivo, riesgo, fix)
- Cambios aplicados (si se pidió remediar)
- Riesgos residuales
