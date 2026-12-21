# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y templates. No existe todavía suite E2E ni prueba visual automatizada.

Fase 0 y la implementación inicial de Fase 1 se validaron el 2026-12-21: build SSR de producción aprobado con 5 rutas prerenderizadas, lint aprobado y 1 prueba unitaria aprobada. El servidor de desarrollo informa `http://localhost:4200/`; la validación HTTP desde otra sesión del entorno restringido no fue posible. No existe todavía suite E2E ni prueba visual automatizada.
