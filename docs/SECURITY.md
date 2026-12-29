# Seguridad

La configuración compartida por SSR solo admite la URL local o la de un proyecto Supabase y su clave publicable. El navegador gestiona su sesión. El servidor usa un cliente anónimo por aplicación SSR, sin persistencia de tokens. No incluir claves privadas en los archivos públicos, en las variables de la aplicación Angular ni en los registros.

Los visitantes leen contenido publicado. RLS y los permisos SQL restringen los cambios a perfiles autorizados. La API de la aplicación no permite escribir roles. Solo administración de confianza puede asociar una cuenta de Auth con un perfil propietario.

Las solicitudes públicas pasan por `create_quote_request`, que exige consentimiento, valida la lista y limita a cinco solicitudes por teléfono normalizado en diez minutos. Este control parcial no cubre spam con números rotativos. Las imágenes admitidas en Storage son JPEG, PNG y WebP de hasta 5 MiB. Las imágenes del catálogo y del sitio son públicas. Las referencias de clientes deben quedarse en el bucket privado y consultarse con enlaces firmados de corta duración.

Quedan pendientes la inspección del contenido binario, la protección adicional contra abuso y la auditoría completa de operaciones administrativas.

## Acceso al panel

Supabase Auth gestiona invitaciones y recuperación. Al abrir un enlace, el cliente retira el fragmento de la barra de direcciones y valida la sesión con Supabase antes de habilitar el formulario de contraseña. No reenviar enlaces ni pegar sus fragmentos en incidencias, capturas o registros. Un enlace inválido no habilita la edición. La sesión existente de un administrador autorizado permite cambiar la contraseña sin reutilizar un enlace.

Cada acceso a una sección del panel comprueba el rol con una consulta a profiles autenticada y protegida por RLS. El servidor no lee sesiones del navegador. En una recarga, la ruta de login permite volver solo a destinos administrativos conocidos.
