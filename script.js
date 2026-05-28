const casos = [
  {
    id: "encendido",
    titulo: "No enciende el equipo",
    descripcion: "Energía, cable, cargador y arranque.",
    agente: "Adriela Adames",
    rol: "Atención de encendido y revisión eléctrica básica.",
    imagen: "assets/images/adriela.png",
    audio: "assets/audio/adriela.mp3",
    infografia: "assets/images/inf_no_enciende.png",
    ayudaConversacion: [
      {
        instruccion: "Revisa si el cable de energía está bien conectado al equipo y al tomacorriente.",
        pista: "Si el cable está flojo, conéctalo firmemente y observa si aparece alguna luz."
      },
      {
        instruccion: "Si es una computadora portátil, conecta el cargador y espera un minuto.",
        pista: "Algunos equipos necesitan recuperar carga antes de encender."
      },
      {
        instruccion: "Mantén presionado el botón de encendido durante diez segundos.",
        pista: "Después de soltar el botón, espera unos segundos para ver si responde."
      }
    ],
    pasosLlamada: [
      ["Confirmar energía", "Verifica cable, cargador, regulador y tomacorriente."],
      ["Probar otra fuente", "Conecta el equipo en otro punto de energía para descartar falla externa."],
      ["Reiniciar encendido", "Mantén presionado el botón por diez segundos y espera la respuesta."],
      ["Confirmar arranque", "Si aparece imagen o luz, deja que el sistema inicie sin interrumpirlo."]
    ]
  },
  {
    id: "internet",
    titulo: "Problemas de internet",
    descripcion: "Conexión, señal, enrutador y navegación.",
    agente: "Keines Bautista",
    rol: "Atención de conectividad y redes escolares.",
    imagen: "assets/images/keines.png",
    audio: "assets/audio/keines.mp3",
    infografia: "assets/images/inf_internet.png",
    ayudaConversacion: [
      {
        instruccion: "Confirma que el equipo esté conectado a la red correcta de la escuela.",
        pista: "Mira el nombre de la red antes de intentar abrir el navegador."
      },
      {
        instruccion: "Acércate al enrutador o al punto de señal si la conexión aparece débil.",
        pista: "Las paredes y la distancia pueden bajar mucho la señal inalámbrica."
      },
      {
        instruccion: "Reinicia el enrutador apagándolo veinte segundos y vuelve a probar la navegación.",
        pista: "Espera a que las luces del enrutador se estabilicen antes de probar otra vez."
      }
    ],
    pasosLlamada: [
      ["Verificar red", "Comprueba que la red seleccionada sea la correcta."],
      ["Revisar señal", "Observa la intensidad de conexión y la distancia al enrutador."],
      ["Reiniciar enrutador", "Apaga el enrutador veinte segundos y enciéndelo otra vez."],
      ["Probar conexión", "Abre el navegador y confirma si ya carga con normalidad."]
    ]
  },
  {
    id: "lento",
    titulo: "Sistema lento o congelado",
    descripcion: "Rendimiento, ventanas abiertas y reinicio.",
    agente: "Charderlin Aismar",
    rol: "Atención de rendimiento del sistema.",
    imagen: "assets/images/charderlin.png",
    audio: "assets/audio/charderlin.mp3",
    infografia: "assets/images/inf_lento.png",
    ayudaConversacion: [
      {
        instruccion: "Espera unos segundos para comprobar si el sistema responde por sí solo.",
        pista: "Evita tocar muchas teclas al mismo tiempo para no saturar más el equipo."
      },
      {
        instruccion: "Cierra programas que no estés usando para liberar memoria.",
        pista: "Empieza por ventanas de navegador, juegos o programas pesados."
      },
      {
        instruccion: "Si sigue congelado, guarda lo posible y reinicia el equipo.",
        pista: "El reinicio limpia procesos bloqueados y suele recuperar el rendimiento."
      }
    ],
    pasosLlamada: [
      ["Esperar respuesta", "Evita tocar muchas opciones mientras el equipo intenta responder."],
      ["Cerrar programas", "Quita ventanas y aplicaciones que no sean necesarias."],
      ["Reiniciar equipo", "Reinicia de forma normal si el sistema lo permite."],
      ["Confirmar rendimiento", "Verifica que teclado, cursor y ventanas respondan bien."]
    ]
  },
  {
    id: "audio",
    titulo: "Audio o micrófono",
    descripcion: "Volumen, permisos, audífonos y micrófono.",
    agente: "Lisselot Cadet",
    rol: "Atención de sonido y micrófono.",
    imagen: "assets/images/lisselot.png",
    audio: "assets/audio/lisselot.mp3",
    infografia: "assets/images/inf_audio.png",
    ayudaConversacion: [
      {
        instruccion: "Revisa que el volumen no esté en silencio y súbelo a un nivel cómodo.",
        pista: "Busca el icono de sonido y confirma que no tenga silencio activado."
      },
      {
        instruccion: "Confirma que el altavoz o micrófono correcto esté seleccionado.",
        pista: "A veces el equipo usa audífonos, bocinas o micrófonos equivocados."
      },
      {
        instruccion: "Desconecta y vuelve a conectar audífonos, bocinas o micrófonos externos.",
        pista: "Después de reconectar, espera unos segundos para que el sistema detecte el dispositivo."
      }
    ],
    pasosLlamada: [
      ["Revisar volumen", "Asegura que el equipo no esté en silencio."],
      ["Elegir dispositivo", "Selecciona el altavoz o micrófono correcto."],
      ["Probar micrófono", "Haz una prueba breve de grabación o llamada."],
      ["Reconectar accesorios", "Vuelve a conectar los dispositivos externos y prueba otra vez."]
    ]
  }
];

const elementos = {
  pantallaIntro: document.getElementById("pantallaIntro"),
  pantallaPlataforma: document.getElementById("pantallaPlataforma"),
  mensajeRobotIntro: document.getElementById("mensajeRobotIntro"),
  mensajeVideoPlataforma: document.getElementById("mensajeVideoPlataforma"),
  robotInteractivo: document.getElementById("robotInteractivo"),
  videoIntro: document.getElementById("videoIntro"),
  videoPlataforma: document.getElementById("videoPlataforma"),
  botonReproducirIntro: document.getElementById("botonReproducirIntro"),
  botonSaltarIntro: document.getElementById("botonSaltarIntro"),
  botonReproducirPlataforma: document.getElementById("botonReproducirPlataforma"),
  botonIrDiagnostico: document.getElementById("botonIrDiagnostico"),
  estadoSistema: document.getElementById("estadoSistema"),
  mensajesChat: document.getElementById("mensajesChat"),
  opcionesChat: document.getElementById("opcionesChat"),
  mensajeAsistente: document.getElementById("mensajeAsistente"),
  barraProgreso: document.getElementById("barraProgreso"),
  panelLlamada: document.getElementById("panelLlamada"),
  navegacion: document.getElementById("navegacion")
};

let casoActivo = null;
let pasoConversacion = 0;
let pasoLlamada = 0;

function actualizarEstado(estado, mensaje, progreso) {
  elementos.estadoSistema.textContent = estado;
  elementos.mensajeAsistente.textContent = mensaje;
  elementos.barraProgreso.style.width = `${progreso}%`;
}

function crearBoton(texto, clase, accion) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = clase;
  boton.textContent = texto;
  boton.addEventListener("click", accion);
  return boton;
}

function crearOpcion(titulo, detalle, accion) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "boton-opcion";
  boton.innerHTML = `<strong>${titulo}</strong><span>${detalle}</span>`;
  boton.addEventListener("click", accion);
  return boton;
}

function detenerMedios() {
  document.querySelectorAll("audio, video").forEach((medio) => {
    medio.pause();
    medio.currentTime = 0;
  });
}

function escribirMensaje(tipo, texto) {
  const burbuja = document.createElement("div");
  burbuja.className = `burbuja ${tipo}`;
  burbuja.textContent = texto;
  elementos.mensajesChat.appendChild(burbuja);
  elementos.mensajesChat.scrollTop = elementos.mensajesChat.scrollHeight;
}

function limpiarOpciones() {
  elementos.opcionesChat.replaceChildren();
}

function limpiarNavegacion() {
  elementos.navegacion.replaceChildren();
}

function salirDeLlamada() {
  document.body.classList.remove("modo-llamada");
}

function entrarEnLlamada() {
  document.body.classList.add("modo-llamada");
}

function mostrarIntro() {
  detenerMedios();
  document.body.classList.remove("etapa-plataforma", "etapa-chat", "modo-llamada");
  document.body.classList.add("etapa-intro");
  elementos.videoIntro.currentTime = 0;
  elementos.videoPlataforma.currentTime = 0;
  elementos.mensajeRobotIntro.textContent = "Toca el robot o reproduce el video para iniciar la presentación del sistema.";
}

function reproducirIntro() {
  elementos.mensajeRobotIntro.textContent = "Presentación en curso. Al terminar pasarás a la vista de la plataforma.";
  const reproduccion = elementos.videoIntro.play();
  if (reproduccion) {
    reproduccion.catch(() => {
      elementos.mensajeRobotIntro.textContent = "Toca reproducir en el video para iniciar la presentación.";
    });
  }
}

function mostrarVideoPlataforma() {
  detenerMedios();
  document.body.classList.remove("etapa-intro", "etapa-chat", "modo-llamada");
  document.body.classList.add("etapa-plataforma");
  elementos.videoPlataforma.currentTime = 0;
  elementos.mensajeVideoPlataforma.textContent = "Mira este segundo video. Al finalizar entrarás directamente al diagnóstico conversacional.";
  const reproduccion = elementos.videoPlataforma.play();
  if (reproduccion) {
    reproduccion.catch(() => {
      elementos.mensajeVideoPlataforma.textContent = "Toca reproducir para ver el segundo video de la plataforma.";
    });
  }
}

function reproducirVideoPlataforma() {
  elementos.mensajeVideoPlataforma.textContent = "Video de plataforma en curso. Al terminar se abrirá el diagnóstico.";
  const reproduccion = elementos.videoPlataforma.play();
  if (reproduccion) {
    reproduccion.catch(() => {
      elementos.mensajeVideoPlataforma.textContent = "Toca reproducir en el video para continuar.";
    });
  }
}

function iniciarSistema() {
  detenerMedios();
  document.body.classList.remove("etapa-intro", "etapa-plataforma");
  document.body.classList.add("etapa-chat");
  salirDeLlamada();
  casoActivo = null;
  pasoConversacion = 0;
  pasoLlamada = 0;
  elementos.mensajesChat.replaceChildren();
  limpiarOpciones();
  limpiarNavegacion();
  mostrarEsperaLlamada();
  actualizarEstado("Diagnóstico inicial", "Elige una opción de la conversación. Primero intentaremos resolverlo con indicaciones generales.", 8);

  escribirMensaje("asistente", "Hola, soy El Informático. Primero intentaré ayudarte desde esta conversación.");
  escribirMensaje("asistente", "Selecciona el problema que tiene el equipo.");

  casos.forEach((caso) => {
    elementos.opcionesChat.appendChild(
      crearOpcion(caso.titulo, caso.descripcion, () => iniciarConversacion(caso.id))
    );
  });

  elementos.navegacion.append(
    crearBoton("Reiniciar diagnóstico", "boton-secundario", iniciarSistema)
  );
}

function mostrarEsperaLlamada() {
  elementos.panelLlamada.innerHTML = `
    <div class="espera-llamada">
      <h2>Servicio de llamada</h2>
      <p>Si la conversación no resuelve el problema, aquí se activará el agente, el audio y la infografía paso a paso.</p>
    </div>
  `;
}

function iniciarConversacion(id) {
  const caso = casos.find((item) => item.id === id);
  if (!caso) {
    return;
  }

  detenerMedios();
  salirDeLlamada();
  casoActivo = caso;
  pasoConversacion = 0;
  pasoLlamada = 0;
  limpiarOpciones();
  mostrarEsperaLlamada();
  actualizarEstado("Ayuda inicial", "Responde con los botones preparados. El asistente avanzará según tu respuesta.", 20);

  escribirMensaje("usuario", caso.titulo);
  escribirMensaje("asistente", `Entendido. Vamos a revisar: ${caso.descripcion.toLowerCase()}`);
  mostrarPasoConversacion();
}

function mostrarPasoConversacion() {
  const total = casoActivo.ayudaConversacion.length;
  const ayuda = casoActivo.ayudaConversacion[pasoConversacion];
  const progreso = Math.round(25 + ((pasoConversacion + 1) / total) * 45);
  actualizarEstado("Ayuda inicial", "Sigue el paso indicado. El asistente te llevará hasta la pregunta final.", progreso);

  escribirMensaje("asistente", `Paso ${pasoConversacion + 1}: ${ayuda.instruccion}`);
  limpiarOpciones();

  const esUltimo = pasoConversacion === total - 1;
  elementos.opcionesChat.append(
    crearOpcion(esUltimo ? "Terminé los pasos" : "Siguiente paso", esUltimo ? "Responder si el problema se resolvió." : "Continuar con la siguiente indicación.", avanzarConversacion)
  );
}

function avanzarConversacion() {
  escribirMensaje("usuario", pasoConversacion === casoActivo.ayudaConversacion.length - 1 ? "Terminé los pasos" : "Siguiente paso");
  pasoConversacion += 1;

  if (pasoConversacion < casoActivo.ayudaConversacion.length) {
    mostrarPasoConversacion();
    return;
  }

  actualizarEstado("Confirmar resultado", "Indica si el problema se resolvió. Si no se resolvió, pasaremos directo a llamada.", 72);
  escribirMensaje("asistente", "¿Funcionó el diagnóstico inicial?");
  limpiarOpciones();
  elementos.opcionesChat.append(
    crearOpcion("Sí, funcionó", "Cerrar el caso como resuelto.", resolverDesdeConversacion),
    crearOpcion("No funcionó", `Pasar directo a llamada con ${casoActivo.agente}.`, activarLlamada)
  );
}

function resolverDesdeConversacion() {
  detenerMedios();
  salirDeLlamada();
  limpiarOpciones();
  actualizarEstado("Caso resuelto", "El problema fue resuelto con la ayuda inicial. Puedes iniciar otro diagnóstico.", 100);
  escribirMensaje("usuario", "Sí, funcionó");
  escribirMensaje("asistente", "Excelente. Caso cerrado desde la conversación. Puedes usar el sistema otra vez.");
  mostrarExito("El problema se resolvió con la primera ayuda de la conversación.", false);
}

function activarLlamada() {
  if (!casoActivo) {
    return;
  }

  escribirMensaje("usuario", "No funcionó");
  escribirMensaje("asistente", `Te conectaré con ${casoActivo.agente}. Sigue la infografía paso a paso.`);
  limpiarOpciones();
  entrarEnLlamada();
  pasoLlamada = 0;
  renderizarLlamada();
}

function renderizarLlamada() {
  const pasos = casoActivo.pasosLlamada.map((paso, indice) => {
    return `
      <div class="paso" data-paso="${indice}">
        <div class="numero">${indice + 1}</div>
        <div>
          <h3>${paso[0]}</h3>
          <p></p>
        </div>
      </div>
    `;
  }).join("");

  elementos.panelLlamada.innerHTML = `
    <div class="agente-activo">
      <section class="tarjeta-agente">
        <div class="foto-agente">
          <img src="${casoActivo.imagen}" alt="${casoActivo.agente}">
        </div>
        <div>
          <h2>${casoActivo.agente}</h2>
          <p>${casoActivo.rol}</p>
        </div>
        <audio id="audioAgente" src="${casoActivo.audio}" controls preload="auto"></audio>
        <div class="aviso" id="avisoAudio">Audio del agente cargado. Si no inicia solo, toca reproducir.</div>
      </section>
      <section class="zona-infografia">
        <img class="infografia" src="${casoActivo.infografia}" alt="Infografía de ${casoActivo.titulo}">
        <div class="pasos" id="listaPasosLlamada">${pasos}</div>
        <div class="pregunta oculto" id="preguntaLlamada">
          <h3>¿Se resolvió el problema con la llamada?</h3>
          <div class="acciones">
            <button class="boton-principal" type="button" id="botonCasoResuelto">Sí, se resolvió</button>
            <button class="boton-alerta" type="button" id="botonEscalar">No, soporte avanzado</button>
          </div>
        </div>
      </section>
    </div>
  `;

  const audio = document.getElementById("audioAgente");
  const reproduccion = audio.play();
  if (reproduccion) {
    reproduccion.catch(() => {
      document.getElementById("avisoAudio").textContent = "Toca reproducir para escuchar al agente.";
    });
  }

  const botonCasoResuelto = document.getElementById("botonCasoResuelto");
  const botonEscalar = document.getElementById("botonEscalar");

  botonCasoResuelto.addEventListener("click", () => {
    mostrarExito("La llamada guiada resolvió el problema técnico.", true);
  });
  botonEscalar.addEventListener("click", mostrarEscalamiento);
  actualizarVistaLlamada();
}

function actualizarVistaLlamada() {
  const total = casoActivo.pasosLlamada.length;
  const ultimo = pasoLlamada === total - 1;
  const progreso = Math.round(45 + ((pasoLlamada + 1) / total) * 42);
  actualizarEstado("Llamada guiada", "El audio continúa sin reiniciarse. Sigue el paso resaltado en la infografía.", progreso);

  document.querySelectorAll("#listaPasosLlamada .paso").forEach((elementoPaso, indice) => {
    const detalle = elementoPaso.querySelector("p");
    elementoPaso.classList.toggle("visto", indice < pasoLlamada);
    elementoPaso.classList.toggle("activo", indice === pasoLlamada);
    detalle.textContent = indice <= pasoLlamada ? casoActivo.pasosLlamada[indice][1] : "Este paso se mostrará cuando avances.";
  });

  const pregunta = document.getElementById("preguntaLlamada");
  pregunta.classList.toggle("oculto", !ultimo);

  limpiarNavegacion();
  elementos.navegacion.append(
    crearBoton("Nuevo diagnóstico", "boton-secundario", iniciarSistema),
    crearBoton(ultimo ? "Repetir llamada" : "Siguiente paso", "boton-principal", () => {
      pasoLlamada = ultimo ? 0 : pasoLlamada + 1;
      actualizarVistaLlamada();
    })
  );

  const pasoActivoElemento = document.querySelector("#listaPasosLlamada .paso.activo");
  if (pasoActivoElemento) {
    pasoActivoElemento.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function mostrarExito(mensaje, pantallaCompleta) {
  detenerMedios();
  if (pantallaCompleta) {
    entrarEnLlamada();
  }
  actualizarEstado("Caso resuelto", mensaje, 100);
  elementos.panelLlamada.innerHTML = `
    <div class="resultado exito">
      <h2>Caso resuelto</h2>
      <p>${mensaje}</p>
      <p>El sistema queda listo para atender otro equipo sin recargar la página.</p>
    </div>
  `;

  limpiarNavegacion();
  elementos.navegacion.append(
    crearBoton("Nuevo diagnóstico", "boton-principal", iniciarSistema)
  );
}

function mostrarEscalamiento() {
  detenerMedios();
  entrarEnLlamada();
  actualizarEstado("Soporte avanzado", "El caso necesita revisión técnica avanzada. Reproduce el video de apoyo.", 100);

  elementos.panelLlamada.innerHTML = `
    <div class="resultado escalamiento">
      <h2>Soporte avanzado</h2>
      <p>Se recomienda pasar el caso a un técnico para revisión más profunda.</p>
      <video class="video-soporte" id="videoSoporte" src="assets/videos/soporte_avanzado.mp4" controls autoplay playsinline></video>
    </div>
  `;

  const video = document.getElementById("videoSoporte");
  const reproduccion = video.play();
  if (reproduccion) {
    reproduccion.catch(() => {
      actualizarEstado("Soporte avanzado", "Toca reproducir para ver el video de soporte avanzado.", 100);
    });
  }

  limpiarNavegacion();
  elementos.navegacion.append(
    crearBoton("Nuevo diagnóstico", "boton-principal", iniciarSistema)
  );
}

document.addEventListener("DOMContentLoaded", () => {
  elementos.robotInteractivo.addEventListener("click", reproducirIntro);
  elementos.botonReproducirIntro.addEventListener("click", reproducirIntro);
  elementos.botonSaltarIntro.addEventListener("click", mostrarVideoPlataforma);
  elementos.videoIntro.addEventListener("ended", mostrarVideoPlataforma);
  elementos.botonReproducirPlataforma.addEventListener("click", reproducirVideoPlataforma);
  elementos.botonIrDiagnostico.addEventListener("click", iniciarSistema);
  elementos.videoPlataforma.addEventListener("ended", iniciarSistema);
  mostrarIntro();
});
