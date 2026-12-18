/* Two Design · Datos propios de este modelo de invitación (Castillo de Cristal · XV años).
   Cada modelo tiene su propio modelo.js: qué secciones se pueden apagar, los datos de ejemplo,
   los íconos del itinerario, las tipografías y las partes que no se editan como texto.
   El admin, el panel y contenido.js son iguales en todos los modelos. */
window.T2D_MODELO = {
  nombre: "Castillo de Cristal",
  evento: "xv",

  /* Partes que no se editan como texto (las llena el código o son de Two Design) */
  EXCL: "script,style,svg,noscript,#mdl,#wall,#dots,#tl,.cd,#gName,#gPass,#gWord,#gateName,#stTxt,#music,footer,[data-t2d-skip]",

  /* Nombre de cada sección para agruparlos en el admin (por id o clase de la sección) */
  SEC_NAMES: {
    gate: "Portada", inicio: "Inicio", familia: "Bendición de los padres",
    princesa: "La princesa y la fecha", misa: "Ceremonia",
    recepcion: "Recepción", itinerario: "Itinerario",
    dress: "Código de vestimenta", vestimenta: "Código de vestimenta", playlist: "Playlist",
    gifts: "Regalo", regalos: "Regalo", rsvpq: "Confirmación", deseos: "Buenos deseos", rsvp: "Confirmación"
  },

  /* Secciones que se pueden encender o apagar */
  SECTIONS: [
    { k: "familia", sel: "#familia", name: "Bendición de los padres" },
    { k: "princesa", sel: "#princesa", name: "La princesa, la fecha y la cuenta regresiva" },
    { k: "misa", sel: "#misa", name: "Ceremonia" },
    { k: "recepcion", sel: "#recepcion", name: "Recepción" },
    { k: "itinerario", sel: "#itinerario", name: "Itinerario" },
    { k: "vestimenta", sel: "section.dress", name: "Código de vestimenta" },
    { k: "playlist", sel: "#playlist", name: "Playlist" },
    { k: "regalos", sel: "section.gifts", name: "Regalo (lluvia de sobres)" },
    { k: "deseos", sel: "#deseos", name: "Buenos deseos" },
    { k: "rsvp", sel: "#rsvp", name: "Confirmación de asistencia" }
  ],

  /* Íconos disponibles para el itinerario (medallones de vitral sobre el mismo vidrio: img/ic-NOMBRE.webp; "iglesia" es el campanario, "vals" el abanico con notas) */
  ICONS: ["iglesia", "tiara", "brindis", "cena", "vals", "pastel", "zapatilla", "candelabro"],

  /* Tipografías que se pueden elegir en el admin (la primera es la original de este modelo) */
  FONTS_TITLE: [
    { id: "bodoni", name: "Bodoni Moda (original)", css: '"Bodoni Moda",Didot,Georgia,serif', gf: "Bodoni+Moda:ital,wght@0,400;0,500;1,400;1,500" },
    { id: "playfair", name: "Playfair Display", css: '"Playfair Display",Georgia,serif', gf: "Playfair+Display:ital,wght@0,400;0,600;1,400;1,500" },
    { id: "cormorant", name: "Cormorant Garamond", css: '"Cormorant Garamond",Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,500;0,600;1,500" },
    { id: "libre", name: "Libre Caslon Display", css: '"Libre Caslon Display",Georgia,serif', gf: "Libre+Caslon+Display" },
    { id: "pinyon", name: "Pinyon Script", css: '"Pinyon Script",cursive', gf: "Pinyon+Script" },
    { id: "greatvibes", name: "Great Vibes", css: '"Great Vibes",cursive', gf: "Great+Vibes" }
  ],
  FONTS_BODY: [
    { id: "cormorant", name: "Cormorant Garamond (original)", css: '"Cormorant Garamond",Garamond,Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "ebgaramond", name: "EB Garamond", css: '"EB Garamond",Garamond,Georgia,serif', gf: "EB+Garamond:ital,wght@0,400;0,500;1,400;1,500" },
    { id: "baskerville", name: "Libre Baskerville", css: '"Libre Baskerville",Georgia,serif', gf: "Libre+Baskerville:ital,wght@0,400;0,700;1,400" },
    { id: "lora", name: "Lora", css: "Lora,Georgia,serif", gf: "Lora:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "playfair", name: "Playfair Display", css: '"Playfair Display",Georgia,serif', gf: "Playfair+Display:ital,wght@0,400;0,600;1,400;1,500" }
  ],

  /* Datos de ejemplo del modelo (se reemplazan desde el admin).
     "novios" es el nombre interno del campo: aquí guarda el nombre de la quinceañera. */
  DEF_DATOS: {
    novios: "Valeria Isabel",
    iniciales: { a: "V", b: "I" },
    fecha: "2028-02-19T17:00",
    fechaLimite: "2028-01-19",
    lugar: "Catedral de San José y Casa de Cristal, Antigua Guatemala",
    album: "https://drive.google.com/",
    banco: { banco: "Banco Industrial", tipo: "Monetaria", cuenta: "071-204518-3", nombre: "Daniela Rivas de Morales" },
    itinerario: [
      { hora: "5:00", ampm: "p.m.", titulo: "Misa de acción de gracias", detalle: "Catedral de San José", icono: "iglesia" },
      { hora: "7:00", ampm: "p.m.", titulo: "Cóctel de bienvenida", detalle: "En el patio de Casa de Cristal", icono: "brindis" },
      { hora: "7:45", ampm: "p.m.", titulo: "Entrada de la quinceañera", detalle: "Del brazo de su papá", icono: "tiara" },
      { hora: "8:00", ampm: "p.m.", titulo: "El vals", detalle: "Con su papá y sus chambelanes", icono: "vals" },
      { hora: "8:45", ampm: "p.m.", titulo: "Cena", detalle: "Servida en el salón principal", icono: "cena" },
      { hora: "10:00", ampm: "p.m.", titulo: "Cambio de zapatilla y baile", detalle: "¡A la pista hasta la 1 a.m.!", icono: "zapatilla" },
      { hora: "11:30", ampm: "p.m.", titulo: "Pastel y brindis", detalle: "Un dulce final de cuento de hadas", icono: "pastel" }
    ],
    frases: {
      nosVemos: "Nos vemos el 19 de febrero.",
      graciasNo: "Recibí tu respuesta. ¡Brindaremos por ti!",
      hoyTitulo: "¡Hoy son mis XV años!",
      hoyTexto: "Te espero a las 5:00 p.m. en la Catedral de San José",
      despuesTitulo: "¡Gracias por celebrar conmigo!",
      despuesTexto: "Comparte tus fotos y videos de la fiesta en mi álbum digital"
    }
  },

  /* Nombre de cada frase en el admin */
  FRASE_NAMES: {
    nosVemos: "Al confirmar que sí (después de “Confirmaste X lugares.”)",
    graciasNo: "Al responder que no",
    hoyTitulo: "El día de la fiesta · título de la cuenta regresiva",
    hoyTexto: "El día de la fiesta · texto",
    despuesTitulo: "Después de la fiesta · título",
    despuesTexto: "Después de la fiesta · texto"
  },

  /* Palabras que el admin, el panel y los mensajes usan para este tipo de evento */
  TEXTOS: {
    festejado: "la quinceañera",
    festejadoCap: "La quinceañera",
    delFestejado: "de la quinceañera",
    nombreCampo: "Nombre de la quinceañera (mensajes y calendario)",
    evento: "la fiesta",
    eventoCap: "XV años",
    calendario: "XV años de ",
    panel: "Panel de la quinceañera",
    clave: "Clave de la familia",
    diasPara: "días para la fiesta",
    grupos: ["Familia de mamá", "Familia de papá", "Amigos de la quinceañera", "Amigos de los papás", "Trabajo", "Otros"]
  }
};
