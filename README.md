# Creaciones Maye

Aplicación Angular 21 standalone para presentar productos tejidos y gestionar solicitudes de cotización. El sitio público usa SSR; la administración está cargada de forma diferida. El despliegue objetivo es Cloudflare Workers en `https://creacionesmaye.baramado.com.co`.

## Desarrollo local

```bash
npm ci
npm start
```

La app queda disponible en `http://localhost:4200`. Para integrar Supabase localmente, configurar `.env.local` con `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY`; nunca guardar service role keys en el cliente o en Git.

## Validaciones

```bash
npm run build
npm run lint
npm test -- --watch=false
npm run e2e
```

## Cloudflare

```bash
npm run build:cloudflare
npm run preview:cloudflare
```

El despliegue usa `wrangler.jsonc` y requiere configurar `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` como secrets del Worker. `npm run deploy:cloudflare` publica el Worker y solo debe ejecutarse cuando la configuración remota esté lista.

Consulta [AGENTS.md](AGENTS.md), [estado actual](docs/CURRENT_STATE.md), [tareas](docs/TASKS.md) y [guía de despliegue](docs/DEPLOYMENT.md) antes de continuar el desarrollo.
