# Seguridad

En Fase 0 no se procesan datos de clientes ni existe autenticación. El SSR se mantiene mediante el entrypoint generado por Angular.

Principios futuros: nunca exponer la service role key; usar Auth y RLS; proteger cotizaciones y adjuntos privados; validar en servidor; limitar solicitudes públicas; validar archivos y enlaces; auditar cambios administrativos; y no indexar administración, borradores ni cotizaciones privadas.
