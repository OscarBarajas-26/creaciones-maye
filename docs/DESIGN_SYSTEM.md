# Sistema de diseño

Tokens iniciales en `src/styles/_tokens.scss`: primario `#9C71D1`, primario oscuro `#69439A`, secundario `#BDA0E3`, acento `#E9DDF7`, fondo `#FAF7F2`, superficie `#FFFFFF`, texto `#302638` y texto atenuado `#746779`.

Los encabezados usan Bree Serif y el cuerpo Nunito Sans, con fallbacks locales. Los tokens son predeterminados; el tema publicado se resolverá posteriormente desde configuración persistida sin acceso inseguro a `document` durante SSR. La dirección visual debe ser artesanal, cálida, editorial y accesible.

La administración usa una composición propia con navegación lateral en escritorio y navegación horizontal desplazable en móvil. El dashboard combina tinta ciruela, lavanda y crema, detalles de costura y una ilustración SVG original de hilo. Las tarjetas enlazan a los módulos y presentan métricas reales, estados de carga, error y vacío. Se respeta `prefers-reduced-motion` y se conservan indicadores de foco visibles.
