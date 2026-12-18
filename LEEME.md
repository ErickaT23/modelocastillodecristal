# Castillo de Cristal · XV años · Two Design

Esta carpeta está completa: invitación, admin y panel de la familia. No depende de ninguna otra.
Es el mismo motor que Reina de Corazones, La Debutante, Dolce Vita y Nácar de Orquídeas (admin, panel, Firebase); cambia el diseño (`index.html`, `img/`, `modelo.js`) y los textos son de XV años, no de boda.

Demo: Valeria Isabel · sábado 19 de febrero de 2028 · misa en la Catedral de San José y recepción en Casa de Cristal (nombre inventado), Antigua Guatemala.
Evento de la demo en Firebase: `valeriaisabelxv2028` (nuevo, separado de los demás modelos).

## Lo propio de este diseño

- Tema: princesa de cuento con vitrales: vidrio martillado marfil, rosa perla, oro y un toque de verde salvia; rosas, tiara, castillo. Sin personajes ni marcas (nada de cisnes, listones, carrozas ni zapatillas de cristal).
- Apertura (un solo video real, `img/apertura.mp4`, 10 s, sin sonido; primer cuadro `img/sobre-poster.webp`):
  - Sobre perlado con borde de rosas en oro grabado. Encima, en HTML: el sello de lacre rosa "Mis XV" (`img/sello.webp`) y "Con cariño para" con el nombre del invitado.
  - Al tocar el sello: la solapa se abre, sale luz y aparecen unas puertas de vidrio con un medallón de vitral con tiara. Las puertas se abren hacia un palacio de cuento y la cámara avanza hasta el arco de vitral.
  - El video termina en la misma imagen de la portada: destellos dorados y un fundido suave, sin luz que tape.
- Portada (`img/portada.webp`): arco gótico de vitral con rosas que enmarca el palacio. Encima, con un fundido lento: tiara, "Mis XV años", el nombre, la fecha y el lugar.
- Interior: un solo fondo continuo de vidrio martillado marfil (`img/vidrio.webp`, en mosaico sin costuras). Cada sección lleva una pieza de vitral real hecha sobre ese mismo vidrio, con el tono igualado y los bordes fundidos (sin recuadros). Una luz cruza de vez en cuando el medallón y la ventana de la princesa.
  - Bendición de los padres: medallón de vitral con corona y rosas (`img/bendicion.webp`) con "XV" en oro al centro; papás y padrinos.
  - La princesa: ventana de vitral de una princesa de espaldas en un balcón mirando el palacio (`img/princesa.webp`), sin fotos reales. Debajo: la fecha, "Faltan" y la cuenta regresiva en cuatro ventanitas de arco, y "Agregar al calendario". El día de la fiesta y después, aquí cambian los textos (fases hoy y después); después aparece "Subir mis fotos" con el enlace del álbum del admin.
  - Ceremonia (`img/ceremonia.webp`: vitral de iglesia colonial) y Recepción (`img/recepcion.webp`: salón con candelabro): hora, lugar en caligrafía, dirección, Google Maps y Waze.
  - Itinerario: medallones de vitral a los lados de un hilo de perlas (`img/ic-iglesia` campanario, `ic-brindis`, `ic-tiara`, `ic-vals` abanico con notas, `ic-cena`, `ic-zapatilla` zapatilla de satín, `ic-pastel`, `ic-candelabro`). Se llena solo con el itinerario del admin.
  - Código de vestimenta: vitral de vestido de gala y frac (`img/vestimenta.webp`), etiqueta, colores sugeridos con aro de perlas (champaña, salvia, lavanda, azul polvo, dorado; enlace a Pinterest), Ellas y Ellos en columnas iguales. El rosa y el blanco quedan para la quinceañera.
  - Playlist (caja de música), Regalo / lluvia de sobres (sobre con lacre y corona, datos bancarios en ventana) y Buenos deseos (pluma y tintero; las notas son tarjetas de vidrio en arco con filete dorado y una tiara).
  - Confirmación: el pase llega boca abajo (por detrás son las puertas de vitral de la apertura, `img/pase-reverso.webp`) y se voltea solo o al tocarlo. Por el frente es una tarjeta de vidrio esmerilado con borde de rosas en vitral (`img/pase.webp`) con el nombre, los lugares, la fecha límite, "¿Me acompañas?" y los botones.
- Magia de cuento: pétalos de rosa reales (fotografiados, `img/petalos.webp`) que caen girando al abrir y al confirmar que sí; polvo dorado que flota; destellos al tocar y rastro al deslizar el dedo; frases en caligrafía con oro que brilla; filigrana dorada con una coronita bajo cada título. Todo se apaga con "reducir movimiento".
- Tipografía: Bodoni Moda (títulos y nombres), Pinyon Script (frases y lugares), Cormorant Garamond (textos y versalitas); Cinzel solo en el sello. Tinta rosa antiguo y oro.
- Ícono de pestaña: el sello de lacre rosa real. `img/og.jpg` es la portada con el nombre.
- Ya no lleva galería ni álbum con QR (el enlace del álbum se sigue usando después de la fiesta).

Se publica tal cual (Cloudflare Pages, Netlify u otro hosting de archivos).

## Qué hay aquí

| Archivo | Para qué es |
| --- | --- |
| `index.html` + `img/` | La invitación (el diseño de este modelo) |
| `modelo.js` | Lo propio de este diseño: secciones, datos de ejemplo, íconos, tipografías y palabras de XV años |
| `campos.js` | Lista de textos y enlaces editables (respaldo para el admin) |
| `admin.html` | Admin de Two Design: invitados, textos, enlaces, funciones del panel, mensajes |
| `panel.html` | Panel de la familia: confirmaciones, mensajes, mesas en 3D, banquete, llegadas |
| `contenido.js`, `mensajes.js`, `firebase-db.js` | Motor (no hace falta tocarlos) |
| `firebase-config.js` | Conexión a Firebase y datos del evento |
| `panel.webmanifest` | Para instalar el panel en el celular |

Nota: en el motor, los campos internos se siguen llamando `novios` y `pareja` (así los lee Firebase y el dashboard). En este modelo guardan el nombre de la quinceañera.

## Para cada XV años nuevo

1. Copia esta carpeta completa y ponle el nombre del evento.
2. En `firebase-config.js` cambia:
   - `defaultEventId`: un nombre único, sin espacios ni acentos (ej. `valeriaxv2028`).
   - `pareja`: nombre de la quinceañera y fecha.
3. Publica la carpeta.
4. Entra al admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`
   - **Invitación → Enlace de la invitación:** pega la dirección del sitio.
   - **Invitación → Datos de los XV años:** nombre, iniciales (sello del pase y clave), fecha, fecha límite, lugar, álbum, banco, itinerario y textos.
   - **Invitados:** agrégalos uno por uno o con **Subir lista** (Excel, Word, PDF, texto).
   - **Panel de la familia → Clave de la familia:** toca **Generar** (iniciales del sello + día y mes, ej. `vi-1902` para el 19 de febrero), **Guardar clave** y copia el link para enviárselo.
5. Cambia en `index.html` la línea `og:image` por la dirección completa de `img/og.jpg`
   (es la imagen que se ve al compartir el link por WhatsApp).
6. La portada y el pase llevan el nombre en texto, así que se editan desde el admin.

Esta carpeta trae su propia clave de respaldo del panel (huella en `firebase-config.js` y `panel.html`); solo se usa mientras no se cree una clave desde el admin.

## Direcciones

- Invitación de un invitado: `https://TU-SITIO/?id=1`
- Panel de la familia: `https://TU-SITIO/panel?k=CLAVE-DE-LA-FAMILIA`
- Admin: `https://TU-SITIO/admin?k=CLAVE-DE-TWO-DESIGN`
- Vista previa del admin: `?preview=1` · Grabación: `?video=1` · Fases: `#hoy` y `#despues` en la vista previa

## Firebase

Cada evento vive en `eventos/{defaultEventId}` con estas secciones, que se crean solas:
`invitados`, `rsvp`, `deseos`, `contenido` (lo editado en el admin) y `panel` (grupos, mesas, plano, envíos, llegadas, ajustes).
Las reglas deben permitir leer y escribir en `contenido` y `panel` además de las de siempre.

## Si cambias el diseño de este modelo

Puedes cambiar estilos y textos libremente. Si cambias la estructura de `index.html`, conserva estas piezas que usan el admin y el panel:
`#gateName`, `#gName`, `#gPass`, `#gWord`, los botones `.yn` (Sí / No), `#stTxt`, `#wall`, `#dots`, `#openWish`,
`#tl` (itinerario), `#qrLink`, `#albumBtn`, `#qr`, `#openBank`, `a.cal`, `#monoT` y las secciones listadas en `modelo.js`.
Después vuelve a generar `campos.js`.
