/* Conexión a Firebase de Two Design (misma base que el admin y el panel).
   PARA CADA EVENTO cambia: defaultEventId (único por evento) y pareja (aquí: nombre de la quinceañera y fecha).
   La clave de la familia se crea desde el admin (Panel → Clave de la familia → Generar). */
const firebaseConfig = {
  apiKey: "AIzaSyAqOZQ5YFOdhL6dblHI5wIx10m6n4xt2Fg",
  authDomain: "buenosdeseos-twodesign.firebaseapp.com",
  databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
  projectId: "buenosdeseos-twodesign",
  storageBucket: "buenosdeseos-twodesign.firebasestorage.app",
  messagingSenderId: "577908051871",
  appId: "1:577908051871:web:27fbd4e06b3d18da14b7aa"
};

const config = {
  event: {
    defaultEventId: "valeriaisabelxv2028",
    databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
    eventIdParam: "eventId",
    legacyFallback: { read: false, write: false, subscribe: false }
  },
  panel: {
    /* Huella de la clave de respaldo de esta carpeta (solo se usa si no se ha creado una clave desde el admin) */
    claveHash: "f152636fa0981c4aa0e08c408cd4d430dc1fa1ac2fb127fd58ffe858c3eb2cdd"
  },
  /* "pareja" es el nombre interno del campo; en este modelo guarda a la quinceañera */
  pareja: {
    nombres: "Valeria Isabel",
    fecha: "19-02-2028",
    fechaVisible: "19.02.2028"
  }
};

window.config = config;
window.firebaseConfig = firebaseConfig;
