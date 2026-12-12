# Informe de validación — edición web integral

Fecha de preparación: 12 de diciembre de 2026.

## Comprobaciones completadas

- Catálogo bíblico: 66 libros.
- Recursos JSON/GZIP del corpus: 239 archivos parseados sin errores.
- Rutas estándar de libros: presentes para los 66 libros del catálogo.
- Traducciones españolas: siete archivos de traducción disponibles; se verificaron las referencias de Génesis 1:1 y la correspondencia de los códigos USFM para los 66 libros del catálogo en las cinco traducciones con formato USFM.
- Índices de concordancia de ejemplo: G3056 y H3117 presentes y con referencias.
- Macula: archivos gzip válidos; estructura de cinco campos por anotación confirmada.
- Manifiesto de uso sin conexión: todas las rutas verificadas.
- `node --check`: todos los módulos JavaScript y el service worker pasan la comprobación de sintaxis.
- Servidor HTTP local: `index.html` responde HTTP 200 y el catálogo devuelve 66 libros.
- ZIP final: comprobación de integridad del archivo completada.

## Prueba de navegador

Se intentó iniciar Chromium en modo headless contra el servidor local, pero el proceso no completó la carga dentro del límite de ejecución del entorno. Por tanto, esta entrega no afirma que se haya realizado una prueba manual exhaustiva en Chrome, Firefox, Safari, Android o iOS. Se recomienda probar el paquete en los dispositivos objetivo antes de una publicación pública.

## Consideraciones de despliegue

- Publicar bajo HTTPS para habilitar la instalación PWA y el service worker (localhost también sirve para pruebas).
- El botón de preparación offline descarga los recursos disponibles; el tamaño sin comprimir ronda 147 MB y depende de la cuota del navegador.
- Las notas permanecen en el almacenamiento local del navegador y no se sincronizan entre dispositivos.
- Revisar licencias y permisos de redistribución de los corpus, léxicos y traducciones antes de hacer pública la aplicación.
