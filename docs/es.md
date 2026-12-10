# Wire

Envíe las notificaciones de Gladys a su mensajería cifrada Wire.

## Instalación

1. En Gladys, abra **Integraciones** y luego la tienda de integraciones externas.
2. Busque **Wire** y haga clic en **Instalar**.
3. Espere a que arranque el contenedor: la integración aparece en la lista.

## Configuración

Los mensajes de Wire están cifrados de extremo a extremo, por eso la integración publica mediante un **bot de Wire**: créelo en los ajustes de su equipo Wire, añádalo a la conversación que recibirá sus notificaciones y copie su token.

El campo **Dirección de la API de bots** solo se cambia para un servidor Wire privado (solo HTTPS). Después abra **Mi cuenta** en la integración y pegue su **Token del bot de Wire**. Con **Enviar un mensaje de prueba** puede comprobarlo: el mensaje debe aparecer en su conversación.

## Uso

Una vez guardado el token, Gladys envía sus notificaciones y respuestas a su conversación de Wire. Es un canal de solo envío: lo que escriba en Wire no vuelve a Gladys. Las imágenes no se reenvían, solo el texto (4096 caracteres como máximo). Se necesita acceso a Internet (nube).

## Escenas y paneles

La integración no declara disparadores, acciones de escena ni widgets: use la acción de escena estándar «enviar un mensaje» de Gladys, que pasa por Wire para los usuarios con token configurado.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad de Gladys](https://community.gladysassistant.com) o abra un issue en el [repositorio de GitHub](https://github.com/gboulvin/gladys-wire/issues).
