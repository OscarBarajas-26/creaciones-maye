# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y templates. No existe todavía suite E2E ni prueba visual automatizada.

Fase 0, Fase 1 y las dos primeras entregas de Fase 2 se validaron el 2026-12-28: build SSR aprobado, lint aprobado, 1 prueba unitaria aprobada, migraciones aplicadas en Supabase local, 20 tablas y 32 políticas RLS comprobadas. REST público devolvió productos publicados y rechazó creación/lectura directa de cotizaciones; el RPC seguro creó una cotización temporal con un ítem y referencia única, que fue eliminada. No existe todavía suite E2E ejecutada.
