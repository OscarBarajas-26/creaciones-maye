# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y templates. No existe todavía suite E2E ni prueba visual automatizada.

Fase 0, Fase 1 y las seis primeras entregas de Fase 2 se validaron el 2026-12-28. La interfaz multimedia de esta entrega pasa build SSR con 10 rutas, lint, unitarias y las 2 E2E existentes. La migración de Storage no fue aplicada/verificada porque el stack local dejó de responder después del reset; no se declara completa.
