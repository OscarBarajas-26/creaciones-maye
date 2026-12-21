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
