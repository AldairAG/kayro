# Protocolo — Preflight

Ejecutar **antes** de escribir código en cualquier comando.

## Checklist

1. **Clarificar alcance** en una frase: objetivo, módulo, fuera de alcance.
2. **Elegir comando** del [catálogo](../README.md). Si es ambiguo (¿solo API o también UI?), preguntar o usar `desarrollo-fullstack`.
3. **Orientar con graphify** (obligatorio en este repo):
   ```bash
   graphify query "<feature o símbolos relevantes>"
   ```
4. **Leer docs mínimas** del comando (no todo `ARCHITECTURE.md` salvo duda profunda).
5. **Copiar patrón existente** del feature más cercano (`auth`, `usuario`, `perfil`, `red`).
6. **Listar archivos a crear/modificar** antes de editar.
7. Si hay cambio de API: planificar DTOs Java **y** tipos TS (o `desarrollo-dtos` / fullstack).
