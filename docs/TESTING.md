# Pruebas

Las pruebas unitarias usan Vitest mediante `@angular/build:unit-test`. ESLint verifica TypeScript y templates. No existe todavía suite E2E ni prueba visual automatizada.

Fase 0, Fase 1 y las entregas verificables de Fase 2 se validaron el 2026-12-28. La interfaz multimedia, identidad y páginas públicas pasan build SSR con 14 rutas, lint, unitarias y las 2 E2E existentes. La migración de Storage no fue aplicada/verificada porque el stack local dejó de responder después del reset; no se declara completa.

La edición de productos, el CMS inicial y el consumo público de páginas publicadas también fueron validados con build SSR, lint, 1 prueba unitaria y 2 pruebas E2E aprobadas. El CMS añadió una ruta administrativa diferida y el build prerenderizó 15 rutas.

## 2026-12-28 — Páginas públicas informativas

- `npm run build`: aprobado; SSR generó 14 rutas prerenderizadas.
- `npm run lint`: aprobado.
- `npm test -- --watch=false`: aprobado, 1 prueba unitaria.
- `npm run e2e`: aprobado, 2 pruebas existentes.
- Limitación: todavía no hay una prueba E2E específica para las páginas informativas ni para la 404.
