# Comando: `testing`

**Invocación:** `testing …`, `agregar tests …`, `/testing …`  
**Alcance:** Pruebas unitarias/integración según el stack del área tocada.

## Estado del repo

La suite aún está en evolución. Preferir:

- **Backend:** JUnit + mocks de repos/services; UseCase/Query y reglas de red/auth
- **Frontend:** Vitest + Testing Library cuando exista setup en `frontend`
- No inventar un framework distinto al ya configurado en el módulo

## Procedimiento

1. Localizar tooling (`backend/pom.xml`, `frontend/package.json`, tests bajo `backend/src/test`).
2. Si no hay runner configurado: proponer setup mínimo y pedir confirmación antes de instalar deps grandes.
3. Cubrir el camino feliz + 1–2 errores de negocio (`AppException` / validación).
4. No llamar red/BD real en unitarios; mockear repositorios / `ApiBase`.
5. Nombrar tests según convención del archivo vecino.

## Prioridad de cobertura

1. UseCases de escritura (`RegisterUseCase`, login, perfil)
2. Reglas de red / closure
3. Controllers solo si hay lógica no trivial (preferir delgados)
4. Hooks que orquestan thunks

## Verificación

```bash
cd backend && ./mvnw test
cd frontend && npm test   # si está configurado
```

## Salida

- Comando exacto para correr tests
- Casos cubiertos
- Huecos conocidos
