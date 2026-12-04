# Comando: `redisenar`

**Invocación:** `comando rediseñar …`, `rediseñar …`, `/redisenar …`  
**Alcance:** Solo presentación visual (layout, tipografía, color, motion, composición).  
**No hacer:** endpoints, use cases, persistencia, DTOs nuevos, lógica de negocio.

## Entrada esperada del usuario

- Pantalla/componente objetivo (ruta o nombre)
- Intención visual (ej. “más sobrio”, “hero full-bleed”, “admin más denso”)
- Restricciones (mantener copy, brand, flujos)

## Lecturas previas

- [frontend.md](../../architecture/frontend.md)
- Tokens en `frontend/src/index.css`
- Página/feature objetivo (graphify + Read)

## Procedimiento

1. **Preflight** → confirmar que es solo UI.
2. Inspeccionar la pantalla actual y tokens/clases Tailwind ya usadas.
3. Definir dirección visual **una**: tipografía, fondo atmosférico, jerarquía, motion (2–3 intenciones).
4. Aplicar reglas de diseño del proyecto/usuario:
   - Una composición en el primer viewport (no dashboard salvo que lo sea)
   - Brand Kayro como señal hero si es superficie branded
   - Sin cards en hero; cards solo si habilitan interacción
   - Evitar looks genéricos AI (púrpura default, cream+terracota cliché, broadsheet)
   - Hero full-bleed en landings; sin overlays tipo badge/sticker
5. Editar solo Presentation (+ CSS/tokens si hace falta). No tocar slices/thunks salvo props visuales inevitables.
6. Verificar responsive (estructura mobile/desktop).
7. Definition of Done de diseño.

## Salida

- Lista de archivos tocados
- Qué cambió visualmente (1–3 bullets)
- Cómo verlo: `cd frontend && npm run dev` + ruta

## Ejemplo

```text
Usuario: comando rediseñar landing auth — hero full-bleed, brand fuerte, menos clutter
Agente: lee pages/auth + tokens → rediseña presentation → reporta ruta /
```
