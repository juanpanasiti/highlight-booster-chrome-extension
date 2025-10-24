# Highlight Booster for Platzi

Extensión de Chrome (Manifest V3) que mejora la visibilidad de títulos y texto en `<strong>` dentro del área de resumen bajo los videos de clase en Platzi, inyectando estilos CSS de forma segura y no intrusiva.

Nota: Todo el código y los comentarios dentro de los archivos fuente están en inglés, conforme a las convenciones del proyecto.

## Archivos
- `manifest.json` – Configuración principal de la extensión.
- `contentScript.js` – Script que detecta el área de resumen y aplica estilos con un scope controlado.
- `AGENTS.md` – Instrucciones para agentes (este archivo no es necesario para la extensión en Chrome).

## Instalación (modo desarrollador)
1. Abre Chrome y ve a `chrome://extensions/`.
2. Activa "Developer mode" (Esquina superior derecha).
3. Haz clic en "Load unpacked" y selecciona la carpeta del proyecto.

## Uso y pruebas
1. Abre una clase en Platzi (por ejemplo, una URL que coincida con `https://platzi.com/*`).
2. Revisa el área de resumen bajo el video: los títulos y el texto `<strong>` deberán verse más visibles (color llamativo y peso tipográfico mayor) sin afectar otros elementos de la página.
3. Prueba con diferentes cursos/clases para validar consistencia.

## Alcance y consideraciones
- La inyección de estilos se limita solo a contenedores detectados como área de resumen, agregando una clase de scope (`hb-boosted-scope`).
- Se usa `MutationObserver` para detectar cambios en páginas SPA y aplicar estilos a nuevo contenido, con batch para evitar sobrecarga.
- Cuando es posible, el script verifica que el contenedor esté visualmente por debajo del reproductor de video (usando la posición del elemento `<video>`), reduciendo el riesgo de afectar encabezados o barras laterales.
- No se modifica el layout; los cambios son visuales (color, peso, subrayado en enlaces con `<strong>`).

## Depuración
- Abre DevTools en la página de Platzi (F12) y revisa la consola.
- Para ver logs detallados, abre `contentScript.js` y cambia `DEBUG` a `true`.

## Iconos
- Los iconos no son obligatorios para cargar la extensión en modo desarrollador.
- Si deseas añadirlos, agrega `icon48.png` y `icon128.png` y declara la sección `icons` en `manifest.json`.
