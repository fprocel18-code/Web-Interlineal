# Biblia Interlineal Premium — edición web integral

Proyecto web autónomo en HTML, CSS y JavaScript, preparado a partir de los recursos y la lógica de datos incluidos en el ZIP Android facilitado por el usuario. No requiere un backend para las funciones de lectura e investigación incluidas: los corpus se sirven como archivos estáticos.

## Cómo iniciar

No abras `index.html` mediante `file://`. Usa un servidor HTTP local:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000` en Chrome, Edge, Firefox o Safari moderno.

## Publicación

Puedes publicar la carpeta completa en un hosting estático con HTTPS, por ejemplo GitHub Pages, Cloudflare Pages o Netlify. Mantén `index.html` en la raíz y conserva todas las carpetas y rutas. El service worker necesita HTTPS (o `localhost`).

## Funciones incluidas

### Biblioteca y lectura
- Catálogo de 66 libros, con búsqueda y filtros por testamento.
- Lectura por libro, capítulo y versículo con navegación secuencial.
- Corpus LXX, hebreo masorético y Nuevo Testamento griego.
- Selectores de NA28, Textus Receptus, TAGNT y HGIB donde los recursos están disponibles.
- Lectura paralela de siete traducciones españolas: RVR1960, NVI, RVA2015, TLA, DHHS94, TNM 2019 y TNM 1987.
- Visualización de forma, transliteración, glosa y código morfológico cuando el corpus los contiene.

### Inspector filológico
- Diccionarios Strong griego y hebreo.
- Léxico TBESG y TFLSJ.
- Códigos y descripciones TEGMC / STEP.
- Campos Macula Greek: forma normalizada, rol anotado, marco, dominio Louw–Nida y referencia de sujeto.
- Los roles sintácticos se identifican como anotaciones de la fuente; la aplicación no inventa un árbol de dependencias cuando el archivo no lo proporciona.

### Investigación
- Concordancia por Strong y búsqueda por lema.
- Búsqueda global por forma, lema y código morfológico en los corpus locales.
- Progreso de libros examinados y resultados con referencias navegables.
- Comparación paralela de hasta cuatro pasajes desde los resultados.
- Comparación del mismo versículo entre NA28, TR, TAGNT y HGIB en el NT, o LXX y hebreo masorético en los libros del AT. Se muestran textos por edición sin presuponer alineación palabra por palabra.

### Notas y uso sin conexión
- Notas locales con referencia bíblica.
- Exportación e importación de notas en JSON.
- Tema claro/oscuro y diseño adaptable a móvil y escritorio.
- PWA instalable.
- Botón para preparar todos los recursos locales para uso sin conexión. Esta operación es opcional y puede guardar aproximadamente 147 MB de archivos sin comprimir (el tamaño real depende del navegador y del almacenamiento disponible).

## Datos y límites importantes

- Los datos de lectura, léxicos, índices y anotaciones proceden de los recursos del proyecto Android proporcionado; no se sustituyen por fuentes externas.
- La concordancia Strong puede devolver referencias de pasajes indexadas, pero no necesariamente la posición exacta de cada ocurrencia.
- La comparación de ediciones presenta los textos disponibles en cada archivo; no es un aparato crítico exhaustivo ni afirma alineación exacta de tokens entre testigos.
- Macula en este paquete ofrece cinco campos por palabra. La aplicación muestra los roles y campos existentes, pero no crea dependencias sintácticas ausentes.
- Las notas se guardan en el almacenamiento local del navegador. No hay sincronización entre dispositivos ni cuenta de usuario/servidor.
- La descarga offline debe iniciarse manualmente desde la pantalla de inicio con conexión. El espacio requerido depende del navegador.
- El paquete es una aplicación web estática. No genera un APK Android firmado ni publica automáticamente la app en una tienda.

## Verificación de esta entrega

Se validó la sintaxis de los módulos JavaScript, el service worker y la estructura de recursos JSON/GZIP. Se comprobaron 66 entradas de catálogo, 239 recursos JSON/GZIP parseables y ausencia de archivos de corpus estándar faltantes. También se realizó una comprobación automatizada de carga mediante servidor local y navegador Chromium headless; consulta el informe de validación incluido.

Antes de un despliegue público, revisa los términos de distribución de los corpus, léxicos y traducciones incluidos en el proyecto original.
