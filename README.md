# Fernanda Angel — Portafolio

Moda, materia e interacción. Portafolio personal de Fernanda Angel, estudiante de Diseño mención Moda en la Universidad Diego Portales.

## Publicación

Nombre de repositorio previsto: **`portafolio-fernanda-angel`**. Después de crearlo, confirma aquí las direcciones reales que muestre GitHub:

- Repositorio previsto: `https://github.com/fernandaangel-cpu/portafolio-fernanda-angel`
- GitHub Pages previsto: `https://fernandaangel-cpu.github.io/portafolio-fernanda-angel/`

Las direcciones anteriores se vuelven válidas al crear ese repositorio y activar Pages. No son una confirmación de publicación.

## Qué reúne

- **Abigarrado:** vestuario, bordado y producción visual.
- **Diáfano:** investigación material y desarrollo de vestuario con bioplástico.
- **Confiésate aquí · T03:** dos representaciones visuales de una misma expresión.
- **Agotar el archivo · T06:** huella sonora y eco de la lectura.
- **Agotar el archivo · T07:** contacto, permanencia y deformación del archivo.

La landing introduce la práctica y permite filtrar los proyectos por campo. Abigarrado incluye la pestaña «Presencia nacional» con su participación en la pasarela VES 2026. Diáfano incluye «Reconocimiento internacional» con el registro de la galería digital de la China Academy of Art. Estas pestañas se pueden operar con ratón, toque y teclado. Sobre mí es una página independiente. Cada proyecto tiene su propia subpágina, documentación y medios. Los proyectos materiales no tienen una aplicación digital separada: su documentación vive en este mismo repositorio.

## Cómo probar

Abre el enlace publicado de GitHub Pages. No requiere una cuenta de ChatGPT ni instalar dependencias.

Para desarrollo local, desde esta carpeta:

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000`. El servidor es necesario porque `main.js` importa el módulo de animación. No se necesita compilar.

## Estructura

```text
index.html
sobre-mi.html
creditos.html
css/style.css
js/main.js
js/text-scramble.js
assets/images/
assets/video/
assets/licenses/
proyectos/abigarrado/index.html
proyectos/diafano/index.html
proyectos/confiesate-aqui/index.html
proyectos/archivo-sonoro/index.html
proyectos/archivo-tacto/index.html
docs/
README.md
CREDITOS.md
```

## 1. Conceptos y código

Esta sección documenta las tecnologías utilizadas. Los fragmentos corresponden al código del portafolio o, cuando se indica, al código de un proyecto del semestre. La reflexión personal de cierre está reservada en la segunda sección y no ha sido redactada con IA.

### HTML: estructura y navegación

HTML organiza el contenido: encabezados, imágenes, enlaces, navegación y video. Cada proyecto tiene un documento propio para poder acceder directamente a él y volver a la selección.

Fragmento de `index.html`:

```html
<a class="button" href="#proyectos">Ver proyectos</a>
<a class="text-link" href="sobre-mi.html">Conocer mi trabajo</a>
```

Una ruta como `sobre-mi.html` apunta a otro archivo del sitio. Un fragmento como `#proyectos` se desplaza a un elemento con ese identificador dentro de la misma página. Las rutas relativas permiten publicar el sitio dentro de un repositorio de GitHub Pages.

### CSS: sistema gráfico y adaptación

CSS determina tipografía, color, tamaño, disposición y cambios según la pantalla. El fondo predominante es el verde #0E2B0A del PDF original, con acentos rosados #E0ADAC. Archivo Black organiza los títulos y Montserrat la información, retomando las tipografías del portafolio. Las fotografías conservan su color y tienen protagonismo dentro de la grilla.

Fragmento de `css/style.css`:

```css
.project-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 48px 28px;
}

@media (max-width: 700px) {
  .project-card,
  .project-card:nth-child(n+3) {
    grid-column: 1 / -1;
  }
}
```

En una pantalla grande, la grilla permite diferencias de escala entre proyectos. En una pantalla pequeña, cada proyecto ocupa el ancho disponible. También se respeta `prefers-reduced-motion` para reducir el movimiento cuando la persona lo solicita desde el sistema.

### JavaScript: comportamiento

JavaScript responde a la interacción. En este portafolio controla el menú móvil, los filtros y una animación de texto. El contenido principal ya está en HTML: no depende de una aplicación que construya las páginas desde cero.

Fragmento de `js/main.js`:

```js
document.querySelectorAll('.project-card').forEach(card => {
  card.hidden = filter !== 'todos' && card.dataset.category !== filter;
  if (!card.hidden) card.classList.add('is-visible');
});
```

Cada tarjeta tiene una categoría. Al elegir un filtro, las tarjetas de otras categorías se ocultan con `hidden`; no se borran ni se descargan de nuevo.

### Componente adaptado: TextScramble

La etiqueta «Moda · Materia · Interacción» usa una adaptación de **TextScramble**, de Motion Primitives, ibelick, bajo licencia MIT. Se tomó el algoritmo de sustitución progresiva de caracteres y se reemplazó la estructura React por actualizaciones del DOM y un temporizador. Fuente y licencia completas en `CREDITOS.md` y `assets/licenses/`.

Fragmento de `js/text-scramble.js`:

```js
if (progress * text.length > i) {
  scrambled += text[i];
} else {
  scrambled += characterSet[Math.floor(Math.random() * characterSet.length)];
}
```

El movimiento ocurre una vez al entrar y no se aplica a información indispensable como el nombre o los enlaces. Se desactiva con la preferencia de movimiento reducido.

### MQTT: conectar dispositivos

MQTT se utiliza en **T07**, no para conectar este portafolio. Un teléfono publica mensajes pequeños en una sala; el computador suscrito los recibe y transforma la imagen y el sonido. El broker es el intermediario que distribuye esos mensajes.

Fragmento del `app.js` de T07, en `agotar-el-archivo-tacto`:

```js
function broadcast() {
  send('state', { ...state, owner: device, version: ++stateVersion }, true);
}

function publishTouch() {
  const p = [...points.values()];
  receivePoints(p);
  send('touch', { id: device, seq: ++seq, version: stateVersion, points: p });
}
```

`state` comunica la carta y la página seleccionadas; `touch` envía posiciones de contacto. La sala se genera por sesión: el enlace público del portafolio apunta a la experiencia general y no incorpora una sala compartida permanente. Ver el repositorio original para la conexión completa y los créditos de MQTT.js.

### Canvas y Web Audio: dibujar y escuchar

Canvas permite dibujar y transformar píxeles. En T06 sirve para representar la imagen y la grilla; en T07, para construir el desenfoque y deformar regiones del documento. Web Audio carga las muestras y modifica parámetros del sonido. No se debe confundir modificar una imagen o una señal con comprender el sentido de las palabras.

Fragmento de T07:

```js
const pixels = b.getImageData(0, 0, canvas.width, canvas.height);
pixels.data.set(blurRGBA(pixels.data, canvas.width, canvas.height, state.blur));
b.putImageData(pixels, 0, 0);
```

El desenfoque se calcula sobre los píxeles para no depender del filtro de Canvas que falló en algunos teléfonos. El proyecto original contiene el procesamiento sonoro; el portafolio reproduce los registros con la etiqueta HTML `<video>`.

### GitHub y GitHub Pages

GitHub guarda el código y el historial de cambios. GitHub Pages publica los archivos estáticos del repositorio como una web HTTPS. Son dos direcciones distintas: una permite revisar el código y otra usar la experiencia. Activar Pages no convierte por sí solo un enlace en funcional: las rutas de scripts, imágenes y videos deben coincidir con las carpetas subidas.

No hay backend, credenciales ni cuentas de usuario en este portafolio. Los proyectos que requieren cámara o micrófono solicitan esos permisos dentro de su propia experiencia, no desde la landing.

## 2. Reflexión personal del semestre
Durante este semestre me interesó cómo lo digital, las máquinas y la automatización ponen en tensión nuestra idea de lo humano. Intentar que una máquina vea, escuche o responda al contacto también nos obliga a preguntarnos qué significa percibir y cuánto de una experiencia podemos comprender mediante su registro. Explorar sus capacidades y límites nos enfrenta, al mismo tiempo, a los nuestros.

Merleau-Ponty nos permite pensar la percepción desde el cuerpo; Kosuth, las diferencias entre algo y sus representaciones; Blanchot, el deseo de alcanzar aquello que puede perderse en ese intento. Estas preguntas atraviesan mis proyectos: registrar un gesto, traducir la escritura en sonido o deformar una palabra mediante la insistencia son formas de examinar nuestra relación con lo que buscamos comprender. 

En Agotar el archivo, la tecnología permite aproximaciones nuevas a las cartas, pero también hace visibles las decisiones que organizan esa aproximación. Elegir qué medir y cómo traducirlo implica construir una interpretación. Me interesa seguir insistiendo en ese límite: cuánto podemos conocer de una persona, una huella o un recuerdo, y qué ocurre cuando nuestro deseo de comprender comienza a transformar aquello que intentamos conocer.



## Créditos y uso de IA

- Proyectos, selección y dirección del portafolio: Fernanda Angel.
- Código, adaptación técnica, optimización y redacción descriptiva preparados con asistencia de ChatGPT/Codex. Revisión y decisiones finales: Fernanda Angel.
- Componente de la landing: TextScramble, Motion Primitives, ibelick, MIT, adaptado a JavaScript sin framework.
- Tipografías: Archivo Black y Montserrat, Google Fonts, SIL OFL 1.1.
- Imágenes: portafolio y archivos aportados; créditos de fotógrafos y colaboradores por completar con los datos reales de producción. No se declara una licencia libre de esas fotografías.
- Audio de T06: banco de síntesis original, declarado CC0 1.0 en su repositorio.

