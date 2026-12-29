# Guía de desarrollo

Usar Node 24 LTS, npm 11, Angular CLI 21 y TypeScript 5.9. Ejecutar:

```bash
npm install
npm start
npm run build
npm run lint
npm test -- --watch=false
```

Los componentes son standalone y las rutas públicas y administrativas deben conservar layouts separados. Revisar `docs/ARCHITECTURE.md` antes de crear abstracciones.

Para usar datos reales copia `.env.example` en `.env.local` y configura la URL y la clave publicable del proyecto. La aplicación lee el par de variables al iniciar el servidor. Si ambas están vacías, se activa la demostración. La referencia de la CLI en supabase/.temp es independiente del destino de la aplicación. No se versiona ninguno de los dos archivos locales.
