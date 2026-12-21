# Historial de desarrollo

## 2026-12-21 — Fase 0: inicialización

- Objetivo: preparar la base técnica y documental de Creaciones Maye.
- Tareas: inspección del repositorio; Angular SSR; SCSS, tokens, rutas y layouts mínimos; Angular ESLint; documentación persistente.
- Archivos: configuración Angular, `package.json`, `src/`, `AGENTS.md`, `README.md`, `docs/`.
- Decisiones: conservar Angular 21, usar standalone y SSR oficial, diferir administración y mantener Supabase fuera de esta fase.
- Pruebas: `npm run build` aprobado; `npm run lint` aprobado; `npm test -- --watch=false` aprobado (1 archivo, 1 prueba).
- Bloqueos: el instalador de ESLint intentó resolver v22; se corrigió fijando paquetes v21.
- Estado: Fase 0 completada técnicamente y detenida para revisión del propietario.
- Siguiente tarea: revisar resultados y comenzar Fase 1 si se aprueba.
