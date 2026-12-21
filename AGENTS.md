# Instrucciones para agentes

Este repositorio contiene la plataforma de presentación y cotizaciones de Creaciones Maye.

Antes de modificar código, leer `AGENTS.md`, `docs/CURRENT_STATE.md`, `docs/TASKS.md` y `docs/PROJECT_CONTEXT.md`; revisar también la documentación del módulo afectado y su implementación actual.

## Reglas obligatorias

1. Mantener Angular standalone, TypeScript estricto, SSR y SCSS.
2. Documentar cualquier cambio tecnológico en `docs/decisions/`.
3. No almacenar secretos, tokens, contraseñas ni datos personales reales.
4. No declarar tareas completas sin ejecutar las verificaciones aplicables.
5. No ocultar errores ni inventar datos de producción.
6. Mantener separados sitio público y administración; el administrador será diferido.
7. Mantener compatibilidad SSR al usar APIs del navegador.
8. No agregar Supabase, credenciales o migraciones ficticias antes de su fase.
9. Evitar dependencias y abstracciones sin responsabilidad clara.
10. No realizar commits, push, despliegues ni cambios destructivos sin autorización.
11. Actualizar estado, tareas, historial y changelog cuando cambie el producto.
12. Conservar historial, bloqueos y resultados reales de pruebas.

Antes de finalizar una sesión, ejecutar `npm run build`, `npm run lint` y las pruebas aplicables; registrar cualquier limitación.
