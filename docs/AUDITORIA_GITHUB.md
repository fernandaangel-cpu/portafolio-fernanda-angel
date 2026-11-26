# Revisión de GitHub — 25 de noviembre de 2026

Revisión de lectura de los repositorios indicados. No se modificó la cuenta ni los proyectos existentes. Las tres experiencias respondieron con HTTP 200 durante la preparación; esto confirma su disponibilidad, no una prueba completa de cámara, audio o teléfono físico.

## Enlaces que conserva el portafolio

| Proyecto | Repositorio | Experiencia |
| --- | --- | --- |
| T03 | https://github.com/fernandaangel-cpu/confiesate-aqui-t03 | https://fernandaangel-cpu.github.io/confiesate-aqui-t03/confiesa-aqui/ |
| T06 | https://github.com/fernandaangel-cpu/agotar-el-archivo | https://fernandaangel-cpu.github.io/agotar-el-archivo/ |
| T07 | https://github.com/fernandaangel-cpu/agotar-el-archivo-tacto | https://fernandaangel-cpu.github.io/agotar-el-archivo-tacto/ |

## About: datos listos para copiar

En cada repositorio pulsa el engranaje junto a About. En Website pega su experiencia de la tabla anterior.

**T03**

- Description: `Confesionario visual: una cámara genera dos representaciones de una expresión mediante MediaPipe y OpenCV.js. Fernanda Angel · DPPI 2026.`
- Topics: `mediapipe`, `opencv`, `computer-vision`, `interaction-design`, `github-pages`.

**T06**

- Description: `Tres cartas recuperadas se traducen en huellas sonoras y ecos de lectura. Fernanda Angel · DPPI 2026.`
- Topics: `web-audio`, `sonification`, `archive`, `interaction-design`, `github-pages`.

**T07**

- Description: `Lectura por contacto: un teléfono revela y deforma cartas mediante MQTT, imagen y sonido. Fernanda Angel · DPPI 2026.`
- Topics: `mqtt`, `touch`, `web-audio`, `archive`, `github-pages`.

Los tres repositorios tenían Website vacío y Topics sin completar durante la revisión. T03 también carecía de descripción en About.

## Archivos y README

- Los tres contienen README y las experiencias están publicadas.
- No se encontraron ZIP en los árboles revisados.
- T03 mantiene la aplicación dentro de `confiesa-aqui/`, con varias guías y `tests.mjs`. No cambies esa carpeta sin actualizar el enlace publicado y las rutas.
- T06 conserva pruebas (`tests.mjs`, `capture-flow.test.mjs`) y código en raíz.
- T07 conserva `tests.mjs` y `EMPIEZA_AQUI.md` en raíz.
- La pauta solicita evitar copias y pruebas en la estructura final de entrega. Puedes conservar las pruebas en una rama de desarrollo antes de retirarlas de la rama publicada. No borres archivos que importen los scripts en ejecución ni reorganices `js`/`css` sin corregir sus rutas.
- Las carpetas `audio`, `letters` y `vendor` de T07 son necesarias. Conserva las licencias de terceros.
- No se realizó una auditoría exhaustiva de secretos en todo el historial. Los archivos públicos consultados no requieren claves del usuario para utilizar las experiencias.

## Cambios de documentación necesarios

- Añadir a cada README un video o GIF real de funcionamiento. No se encontraron archivos de video en los árboles revisados ni enlaces a ellos en sus README.
- T07: corregir referencias antiguas a controles y tiempos si se mantiene la versión simplificada. El `app.js` público consultado tiene `delay:2.5`; el README todavía describe parámetros de una revisión anterior. Conservar el relato y actualizar solamente lo técnico que ya no corresponde.
- T03: mantener la aclaración de que «Probar sin cámara» es una simulación; no presentarla como detección real.
- T06: conservar origen y licencia de las diez muestras, y distinguirlas de los derechos de las cartas.

## Perfil

Añade retrato, bio, enlace al portafolio y README de perfil. Fija el portafolio y las tres experiencias. Esto requiere editar tu cuenta de GitHub; el paquete solo deja los contenidos preparados.
