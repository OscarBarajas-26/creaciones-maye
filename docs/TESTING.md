# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y templates. No existe todavía suite E2E ni prueba visual automatizada.

Fase 0, Fase 1 y las cinco primeras entregas de Fase 2 se validaron el 2026-12-28: build SSR aprobado con 8 rutas prerenderizadas, lint aprobado, 1 prueba unitaria aprobada y 2 pruebas E2E aprobadas. Migraciones y RPC pasan en Supabase local. E2E cubre navegación catálogo → detalle → cotización y redirección de visitante no autenticado desde administración. Falta login E2E con usuario administrativo real.
