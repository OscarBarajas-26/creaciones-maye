# ADR 0002: búsqueda de catálogo e índices de consulta

- Estado: aceptada para implementación local; aplicación en producción pendiente de confirmación.
- Fecha: 2026-12-29.

## Contexto

El catálogo cargaba sus productos completos y filtraba el texto solo en el navegador. El detalle también dependía de productos ya presentes en memoria. Varias consultas de administración ordenan filas cronológicamente o filtran por claves foráneas sin un índice que coincida con su patrón.

## Decisión

Usar `pg_trgm` para buscar fragmentos de nombre, descripción y nombre de categoría publicada. Exponer la búsqueda mediante `search_published_products(text)` como función `SECURITY INVOKER`, con normalización y límite de resultados, de modo que RLS conserve el control de lectura. Cargar el catálogo en lotes de 24 y consultar el detalle por el slug único. Agregar índices btree para ordenamientos frecuentes y columnas foráneas usadas por políticas o relaciones.

## Consecuencias

- El navegador no descarga todo el catálogo en el primer request.
- Las búsquedas de tres o más caracteres consultan PostgreSQL y aprovechan índices GIN cuando el planificador los considera apropiados.
- La búsqueda está limitada a 60 resultados por request y no afirma tiempos específicos sin datos representativos.
- Los índices consumen espacio y agregan trabajo a las escrituras; se limitan a patrones presentes en consultas o relaciones actuales.
- La migración está aplicada en Docker local. La ejecución contra Supabase de producción requiere confirmación hosted explícita.
