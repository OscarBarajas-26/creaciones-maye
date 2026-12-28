# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y templates. No existe todavía suite E2E ni prueba visual automatizada.

Fase 0, Fase 1 y las cuatro primeras entregas de Fase 2 se validaron el 2026-12-28: build SSR aprobado con 8 rutas prerenderizadas, lint aprobado y 1 prueba unitaria aprobada. Migraciones y RPC pasan en Supabase local. Guard, login, creación de productos y actualización de estados compilan; aún falta un test de login con usuario real y la suite E2E.
