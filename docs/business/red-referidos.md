# Negocio — Red de referidos

Modelo de negocio y persistencia de la red (closure table). Complementa [schema.md](../database/schema.md).

## Objetivo

Representar la jerarquía patrocinador → referidos de forma eficiente para consultas por profundidad (hasta 7 niveles en el código actual).

## Conceptos

| Concepto | Descripción |
|----------|-------------|
| Patrocinador | Usuario padre al registrar (`patrocinador` / inviter username) |
| Referido directo | Hijo inmediato en la red |
| Relación de closure | Par ancestro–descendiente con `profundidad` |
| Profundidad 0 | Relación de un usuario consigo mismo |
| Profundidad n | Distancia del ancestro al descendiente |

## Reglas al registrar

1. Crear `Perfil` + `Usuario` (password BCrypt, rol/rango iniciales).
2. Crear relación propia: `RelacionRed(usuario→usuario, profundidad = 0)`.
3. Si hay patrocinador: copiar ancestros del patrocinador con `profundidad + 1` hacia el nuevo usuario.
4. Emitir JWT tras persistir.

## Consulta

`GET /api/usuario/red/{usuarioId}` → `GetRedQuery` → `RedService.findByAncestroId` (profundidades 1–7) → `List<UsuarioDto>`.

## Implicaciones técnicas

1. La fuente de verdad de la red es `RelacionRed` / `RelacionRedId`, no solo el grafo `patrocinador`/`referidosDirectos` en `Usuario`.
2. No “reparar” la closure a mano desde UI; los cambios pasan por use cases de dominio.
3. Consultas de lectura en `query/`; altas/cambios estructurales en `usecase/`.
4. Cualquier cambio al algoritmo de profundidad o límites debe actualizar este doc + tests.

## Fuera de alcance actual

No reinventar el modelo de red ni migrar a adjacency-list pura salvo pedido explícito + ADR.
