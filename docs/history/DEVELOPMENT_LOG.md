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

## 2026-12-21 — Fase 1: landing page

- Objetivo: implementar la primera landing page visual de Creaciones Maye.
- Tareas: secciones hero, productos destacados, categorías, cotización personalizada y proceso; decoración artesanal CSS; modelo local tipado y componente reutilizable de producto; ruta dinámica de producto preparada para SSR.
- Archivos: `src/app/features/storefront/home/`, `src/app/shared/components/product-card/`, `src/app/shared/models/product.model.ts`, `src/app/app.routes.server.ts` y documentación de estado.
- Decisiones: usar placeholders locales sin fotografías externas ni datos ficticios de producción; reservar Supabase para Fase 2.
- Pruebas: build SSR aprobado con 5 rutas prerenderizadas; lint aprobado; 1 prueba unitaria aprobada. `ng serve --host 0.0.0.0` informa `http://localhost:4200/`.
- Bloqueos: la verificación HTTP con `curl` desde otra sesión recibió `connection refused` por el aislamiento del entorno; el proceso de Angular permanece activo e informa el endpoint local.
- Estado: Fase 1 inicial completada; pendiente revisión visual.
- Siguiente tarea: validar visualmente y luego iniciar Fase 2 con configuración segura de Supabase.
