# ADR 0001: stack tecnológico inicial

- Estado: aceptada
- Fecha: 2026-12-21

## Decisión

Conservar Angular 21 standalone, TypeScript estricto, SCSS, Angular Router, SSR oficial con `@angular/ssr`, Vitest y Angular ESLint 21. El backend futuro utilizará Supabase/PostgreSQL/Auth/Storage/RLS.

## Motivo

El repositorio ya era Angular 21 y el alcance exige SSR, carga diferida del administrador y una aplicación única con layouts independientes. Mantener el stack reduce migraciones innecesarias.

## Consecuencias

Cloudflare queda pendiente de validar contra el runtime SSR. Supabase no se incorpora hasta la Fase 2. Todo cambio de stack requiere un ADR posterior.
