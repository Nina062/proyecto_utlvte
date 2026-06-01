// ==========================================
// MÓDULO 1: CHATBOT INSTITUCIONAL INTELIGENTE (GEMINI)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const botonChat = document.getElementById('boton-chat');
    const ventanaChat = document.getElementById('ventana-chat');
    const botonCerrar = document.getElementById('boton-cerrar');
    const botonEnviar = document.getElementById('boton-enviar');
    const entradaUsuario = document.getElementById('entrada-usuario');

    // Mostrar u ocultar ventana flotante
    if (botonChat) {
        botonChat.addEventListener('click', () => {
            ventanaChat.classList.toggle('d-none');
        });
    }

    if (botonCerrar) {
        botonCerrar.addEventListener('click', () => {
            ventanaChat.classList.add('d-none');
        });
    }

    if (botonEnviar) {
        botonEnviar.addEventListener('click', procesarMensaje);
    }

    if (entradaUsuario) {
        entradaUsuario.addEventListener('keypress', (evento) => {
            if (evento.key === 'Enter') {
                procesarMensaje();
            }
        });
    }
});

async function procesarMensaje() {
    const campoTexto = document.getElementById('entrada-usuario');
    const mensajeTexto = campoTexto.value.trim();

    if (!mensajeTexto) return;

    // Mostrar mensaje del usuario (esUsuario = true)
    dibujarMensajeEnPantalla(mensajeTexto, true);
    campoTexto.value = "";

    try {
        const respuestaServidor = await fetch('/.netlify/functions/chatbot', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mensaje: mensajeTexto })
        });

        const datos = await respuestaServidor.json();

        if (respuestaServidor.ok) {
            dibujarMensajeEnPantalla(datos.respuesta, false);
        } else {
            console.error(datos);
            dibujarMensajeEnPantalla(
                datos.error || datos.respuesta || 'Error desconocido',
                false
            );
        }
    } catch (error) {
        dibujarMensajeEnPantalla('Error de conexión con el servidor.', false);
    }
}

// Dibuja los mensajes usando TUS estilos de style.css (.user-msg y .bot-msg)
function dibujarMensajeEnPantalla(texto, esUsuario) {
    const cajaMensajes = document.getElementById('caja-mensajes');
    const contenedorMensaje = document.createElement('div');

    // Selecciona tus clases según quién escribe
    const claseTipo = esUsuario ? 'user-msg' : 'bot-msg bg-white';

    // Aplica tu clase .chat-msg que controla el tamaño y la fuente
    contenedorMensaje.className = `chat-msg ${claseTipo} p-2 rounded-3 shadow-sm mb-3`;

    const textoFormateado = texto.replace(/\n/g, '<br>');
    contenedorMensaje.innerHTML = textoFormateado;

    cajaMensajes.appendChild(contenedorMensaje);
    cajaMensajes.scrollTop = cajaMensajes.scrollHeight;
}


// ==========================================
// MÓDULO 2: SIMULADOR ACADÉMICO (INNOVACIÓN)
// ==========================================
function calcularProyeccion() {
    const p1 = parseFloat(document.getElementById('p1').value);
    const p2 = parseFloat(document.getElementById('p2').value);
    const alertBox = document.getElementById('contenedor-resultado');

    alertBox.className = "mt-4 alert d-none border-0 shadow-sm";

    if (isNaN(p1) || isNaN(p2) || p1 < 0 || p1 > 10 || p2 < 0 || p2 > 10) {
        alertBox.innerText = "Error: Las calificaciones ingresadas deben estar comprendidas estrictamente en la escala matemática de 0 a 10.";
        alertBox.classList.add('alert-danger');
        alertBox.classList.remove('d-none');
        return;
    }

    const acumulado = p1 + p2;
    const requeridoExamen = 21 - acumulado;

    alertBox.classList.remove('d-none');

    if (requeridoExamen > 10) {
        alertBox.innerHTML = `<strong>Diagnóstico Crítico:</strong> Has acumulado ${acumulado.toFixed(2)} pts. Necesitarías obtener un valor de <strong>${requeridoExamen.toFixed(2)}</strong> en el examen de fin de ciclo. Condición: Reprobación inminente o examen de gracia.`;
        alertBox.classList.add('alert-danger');
    } else if (requeridoExamen <= 0) {
        alertBox.innerHTML = `<strong>Diagnóstico Exitoso:</strong> Registras un acumulado de ${acumulado.toFixed(2)} pts. <strong>¡Asignatura aprobada automáticamente!</strong> Ya cumples la base requerida.`;
        alertBox.classList.add('alert-success');
    } else {
        alertBox.innerHTML = `<strong>Proyección de Estudio:</strong> Registras un acumulado de ${acumulado.toFixed(2)} pts. Estás en zona de evaluación. Necesitas una nota mínima de <strong>${requeridoExamen.toFixed(2)} / 10</strong> en tu examen final para aprobar la asignatura.`;
        alertBox.classList.add('alert-info');
    }
}

// ==========================================
// MÓDULO 3: JUEGO DE TRIVIA ACADÉMICA
// ==========================================
const datasetPreguntas = [
    { q: "¿Cuál es el paradigma de programación enfocado en objetos y clases?", o: ["Estructural", "Funcional", "Orientado a Objetos", "Declarativo"], a: 2 },
    { q: "¿En qué semestre se imparte la materia de programación avanzada?", o: ["Primer Semestre", "Quinto Semestre", "Noveno Semestre", "Tercer Semestre"], a: 2 },
    { q: "En redes de datos, ¿qué protocolo asegura la transmisión confiable?", o: ["UDP", "TCP", "IPX", "ICMP"], a: 1 }
];

let indicePregunta = 0;
let score = 0;

function comenzarTrivia() {
    document.getElementById('pantalla-inicio').classList.add('d-none');
    document.getElementById('pantalla-resultados').classList.add('d-none');
    document.getElementById('pantalla-juego').classList.remove('d-none');
    indicePregunta = 0;
    score = 0;
    renderizarPregunta();
}

function renderizarPregunta() {
    if (indicePregunta >= datasetPreguntas.length) {
        finalizarTrivia();
        return;
    }

    document.getElementById('retroalimentacion').innerText = "";
    const pct = (indicePregunta / datasetPreguntas.length) * 100;
    document.getElementById('barra-progreso').style.width = `${pct}%`;

    const item = datasetPreguntas[indicePregunta];
    document.getElementById('texto-pregunta').innerText = item.q;

    const box = document.getElementById('caja-opciones');
    box.innerHTML = "";

    item.o.forEach((opc, idx) => {
        const btn = document.createElement('button');
        btn.className = "btn btn-outline-success text-start py-2 px-3 fw-medium";
        btn.innerText = `${idx + 1}. ${opc}`;
        btn.onclick = () => evaluarRespuesta(idx);
        box.appendChild(btn);
    });
}

function evaluarRespuesta(seleccionado) {
    const feedback = document.getElementById('retroalimentacion');
    const correcto = datasetPreguntas[indicePregunta].a;

    const btns = document.getElementById('caja-opciones').getElementsByTagName('button');
    for (let b of btns) b.disabled = true;

    if (seleccionado === correcto) {
        score++;
        feedback.className = "mt-3 text-center fw-bold fs-5 text-success";
        feedback.innerText = "¡Validación Correcta! ✔️";
    } else {
        feedback.className = "mt-3 text-center fw-bold fs-5 text-danger";
        feedback.innerText = "Error en el postulado. ❌";
    }

    setTimeout(() => {
        indicePregunta++;
        renderizarPregunta();
    }, 1200);
}

function finalizarTrivia() {
    document.getElementById('pantalla-juego').classList.add('d-none');
    const fin = document.getElementById('pantalla-resultados');
    fin.classList.remove('d-none');
    document.getElementById('puntuacion-final').innerText = `Tu puntaje final es de: ${score} / ${datasetPreguntas.length} respuestas correctas.`;
}

// ==========================================
// MÓDULO 4: RECONOCIMIENTO BIOMÉTRICO (EMOCIONES)
// ==========================================

const video = document.getElementById('webcam');
let totalDetecciones = 0;
let detectorActivo = false;

async function cargarModelosIA() {
    try {
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri('./assets/models'),
            faceapi.nets.faceExpressionNet.loadFromUri('./assets/models')
        ]);
        console.log("Modelos IA cargados correctamente");
    } catch (error) {
        console.error("Error cargando modelos:", error);
        alert("No se pudieron cargar los modelos de Inteligencia Artificial.");
    }
}

async function iniciarSistema() {
    if (detectorActivo) return;
    const btn = document.getElementById('btn-stream');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Inicializando IA...';
    btn.disabled = true;

    try {
        await cargarModelosIA();
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        detectorActivo = true;
        btn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Sistema Activo';
        detectarEmociones();
    } catch (error) {
        console.error(error);
        alert("No se pudo acceder a la cámara.");
        btn.innerHTML = '<i class="fa-solid fa-camera"></i> Activar Cámara';
        btn.disabled = false;
    }
}

function detectarEmociones() {
    setInterval(async () => {
        if (!video.srcObject) return;

        const detecciones = await faceapi
            .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceExpressions();

        if (detecciones.length > 0) {
            const emociones = detecciones[0].expressions;
            let emocion = 'Neutral 😐';
            let precision = 0;

            for (const key in emociones) {
                if (emociones[key] > precision) {
                    precision = emociones[key];
                    emocion = traducirEmocion(key);
                }
            }

            const caja = document.getElementById('emocion');
            const porcentaje = document.getElementById('porcentaje');

            if (caja) caja.innerText = emocion;
            if (porcentaje) porcentaje.innerText = 'Precisión: ' + (precision * 100).toFixed(2) + '%';

            totalDetecciones++;
            actualizarEstadisticas(emocion);
        }
    }, 1500);
}

function traducirEmocion(valor) {
    switch (valor) {
        case 'happy': return 'Alegría 😀';
        case 'sad': return 'Tristeza 😢';
        case 'angry': return 'Enojo 😡';
        case 'surprised': return 'Sorpresa 😲';
        default: return 'Neutral 😐';
    }
}

function actualizarEstadisticas(emocion) {
    const total = document.getElementById('total');
    const ultima = document.getElementById('ultima');
    if (total) total.innerText = totalDetecciones;
    if (ultima) ultima.innerText = emocion;
}

function manual(emocion) {
    const manualResultado = document.getElementById('manualResultado');
    if (manualResultado) {
        manualResultado.innerText = 'Emoción seleccionada: ' + emocion;
    }
    totalDetecciones++;
    actualizarEstadisticas(emocion);
}

// ==========================================
// RECONOCIMIENTO POR IMAGEN
// ==========================================

const imagenInput = document.getElementById('imagenInput');

if (imagenInput) {
    imagenInput.addEventListener('change', async () => {
        const archivo = imagenInput.files[0];
        if (!archivo) return;

        const preview = document.getElementById('preview');
        preview.src = URL.createObjectURL(archivo);
        preview.classList.remove('d-none');

        preview.onload = async () => {
            const deteccion = await faceapi
                .detectSingleFace(preview, new faceapi.TinyFaceDetectorOptions())
                .withFaceExpressions();

            const resultado = document.getElementById('resultadoImagen');

            if (deteccion) {
                const emociones = deteccion.expressions;
                let emocion = 'Neutral 😐';
                let precision = 0;

                for (const key in emociones) {
                    if (emociones[key] > precision) {
                        precision = emociones[key];
                        emocion = traducirEmocion(key);
                    }
                }

                resultado.innerText = emocion + ' - ' + (precision * 100).toFixed(2) + '%';
                totalDetecciones++;
                actualizarEstadisticas(emocion);
            } else {
                resultado.innerText = 'No se detectó rostro';
            }
        };
    });
}


// ==========================================
// LÓGICA DEL MEMORAMA TECH 3D
// ==========================================

const iconosTech = [
    'fa-html5', 'fa-css3-alt', 'fa-js', 'fa-python',
    'fa-react', 'fa-node-js', 'fa-java', 'fa-database'
];

let cartas = [];
let cartasVolteadas = [];
let paresEncontrados = 0;
let movimientos = 0;
let temporizador;
let segundos = 0;
let juegoBloqueado = false;

// Iniciar juego automáticamente cuando cargue la página componentes.html
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("tablero-memorama")) {
        iniciarMemorama();
    }
});

function iniciarMemorama() {
    cartasVolteadas = [];
    paresEncontrados = 0;
    movimientos = 0;
    segundos = 0;
    juegoBloqueado = false;

    document.getElementById('movimientos').innerText = "0";
    document.getElementById('tiempo').innerText = "00:00";
    document.getElementById('alerta-victoria').classList.add('d-none');

    clearInterval(temporizador);

    cartas = [...iconosTech, ...iconosTech];

    // Algoritmo Fisher-Yates para barajar las cartas aleatoriamente
    for (let i = cartas.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
    }

    renderizarTablero();

    temporizador = setInterval(() => {
        segundos++;
        let min = Math.floor(segundos / 60);
        let sec = segundos % 60;
        min = min < 10 ? '0' + min : min;
        sec = sec < 10 ? '0' + sec : sec;
        document.getElementById('tiempo').innerText = `${min}:${sec}`;
    }, 1000);
}

function renderizarTablero() {
    const tablero = document.getElementById('tablero-memorama');
    tablero.innerHTML = '';

    cartas.forEach((icono) => {
        const cartaHTML = `
            <div class="memorama-card" data-icono="${icono}" onclick="voltearCarta(this)">
                <div class="memorama-card-inner">
                    <div class="memorama-front shadow-sm">
                        <i class="fa-solid fa-code"></i>
                    </div>
                    <div class="memorama-back shadow-sm text-institucional">
                        <i class="fa-brands ${icono}"></i>
                    </div>
                </div>
            </div>
        `;
        tablero.innerHTML += cartaHTML;
    });
}

function voltearCarta(cartaElemento) {
    if (juegoBloqueado) return;
    if (cartaElemento.classList.contains('flipped')) return;

    cartaElemento.classList.add('flipped');
    cartasVolteadas.push(cartaElemento);

    if (cartasVolteadas.length === 2) {
        juegoBloqueado = true;
        movimientos++;
        document.getElementById('movimientos').innerText = movimientos;

        const carta1 = cartasVolteadas[0];
        const carta2 = cartasVolteadas[1];

        if (carta1.getAttribute('data-icono') === carta2.getAttribute('data-icono')) {
            carta1.classList.add('matched');
            carta2.classList.add('matched');
            paresEncontrados++;
            cartasVolteadas = [];
            juegoBloqueado = false;

            if (paresEncontrados === iconosTech.length) {
                clearInterval(temporizador);
                document.getElementById('alerta-victoria').classList.remove('d-none');
                document.getElementById('tiempo-final').innerText = document.getElementById('tiempo').innerText;
                document.getElementById('movimientos-finales').innerText = movimientos;
            }
        } else {
            setTimeout(() => {
                carta1.classList.remove('flipped');
                carta2.classList.remove('flipped');
                cartasVolteadas = [];
                juegoBloqueado = false;
            }, 1000);
        }
    }
}

// ==========================================
// MÓDULO INNOVADOR: AGENDA Y RECORDATORIOS SMS (VERSIÓN DEFINITIVA)
// ==========================================

let listaActividades = [];

// 1. Inicializador
document.addEventListener("DOMContentLoaded", function() {
    if(document.getElementById("formulario-agenda")) {
        inicializarAgenda();
    }
});

function inicializarAgenda() {
    const tareasGuardadas = localStorage.getItem('utelvt_agenda');
    if (tareasGuardadas) {
        listaActividades = JSON.parse(tareasGuardadas);
    }
    
    const inputFecha = document.getElementById('fecha-actividad');
    if(inputFecha) {
        const hoy = new Date().toISOString().split('T')[0];
        inputFecha.setAttribute('min', hoy);
    }

    renderizarAgenda();
    iniciarMonitorDeNotificaciones();
}

// 2. Guardar actividad
function guardarActividad(evento) {
    evento.preventDefault(); 

    const titulo = document.getElementById('titulo-actividad').value;
    const materia = document.getElementById('materia-actividad').value;
    const fecha = document.getElementById('fecha-actividad').value;
    const hora = document.getElementById('hora-actividad').value;
    const tipo = document.getElementById('tipo-actividad').value;
    const telefono = document.getElementById('telefono-actividad').value;

    const nuevaActividad = {
        id: Date.now(),
        titulo: titulo,
        materia: materia,
        fecha: fecha,
        hora: hora,
        tipo: tipo,
        telefono: telefono,
        alerta1Hora: false,
        minutoUltimaAlerta: -1, 
        alertaVencida: false 
    };

    listaActividades.push(nuevaActividad);
    ordenarActividades();
    
    localStorage.setItem('utelvt_agenda', JSON.stringify(listaActividades));

    document.getElementById('formulario-agenda').reset();
    
    // Al llamar a esto, ahora dibujará instantáneamente sin errores
    renderizarAgenda();
}

// 3. Marcar como Entregada
function completarActividad(id) {
    listaActividades = listaActividades.filter(actividad => actividad.id !== id);
    localStorage.setItem('utelvt_agenda', JSON.stringify(listaActividades));
    renderizarAgenda();
}

// 4. Ordenar tareas
function ordenarActividades() {
    listaActividades.sort((a, b) => {
        const fechaA = new Date(`${a.fecha}T${a.hora}`);
        const fechaB = new Date(`${b.fecha}T${b.hora}`);
        return fechaA - fechaB;
    });
}

// 5. Motor de Dibujado de Tarjetas (Corregido el bug de actualización)
function renderizarAgenda() {
    const contenedor = document.getElementById('contenedor-actividades');
    const contador = document.getElementById('contador-tareas');
    
    if (!contenedor) return;

    contador.innerText = `${listaActividades.length} Pendientes`;

    // SOLUCIÓN AL BUG: Si no hay tareas, inyectamos el HTML directamente.
    if (listaActividades.length === 0) {
        contenedor.innerHTML = `
            <div class="text-center py-5 text-muted" id="mensaje-vacio">
                <i class="fa-regular fa-calendar-check fa-4x mb-3 text-light"></i>
                <h5>No hay actividades pendientes</h5>
                <p>Tu agenda está libre. Agrega una nueva actividad en el panel izquierdo.</p>
            </div>
        `;
        return;
    }

    // Si hay tareas, limpiamos la caja e insertamos las tarjetas
    contenedor.innerHTML = '';

    const ahora = new Date();
    const hoyStr = ahora.toISOString().split('T')[0];

    listaActividades.forEach(act => {
        const fechaLimite = new Date(`${act.fecha}T${act.hora}`);
        
        let borderClass = 'border-success';
        let badgeColor = 'bg-success';
        let estadoTexto = 'A tiempo';

        if (ahora > fechaLimite) {
            borderClass = 'border-danger';
            badgeColor = 'bg-danger';
            estadoTexto = 'Atrasada';
        } else if (act.fecha === hoyStr) {
            borderClass = 'border-warning';
            badgeColor = 'bg-warning text-dark';
            estadoTexto = '¡Vence Hoy!';
        }

        let iconoTipo = 'fa-file-lines';
        if(act.tipo === 'examen') iconoTipo = 'fa-file-signature';
        if(act.tipo === 'proyecto') iconoTipo = 'fa-laptop-code';
        if(act.tipo === 'exposicion') iconoTipo = 'fa-person-chalkboard';

        const fechaFormat = new Date(`${act.fecha}T00:00:00`).toLocaleDateString('es-ES');
        const infoTelefono = act.telefono ? `<p class="mb-0 mt-2 small text-primary fw-bold"><i class="fa-solid fa-mobile-screen me-1"></i> SMS al: +593 ${act.telefono}</p>` : '';

        const htmlCard = `
            <div class="card shadow-sm border-0 border-start border-4 ${borderClass} bg-light" style="transition: all 0.3s ease;">
                <div class="card-body d-flex justify-content-between align-items-center p-3">
                    <div>
                        <span class="badge ${badgeColor} mb-2">${estadoTexto}</span>
                        <h5 class="fw-bold mb-1 text-dark">${act.titulo}</h5>
                        <p class="mb-0 text-muted small"><i class="fa-solid fa-book text-secondary me-1"></i> ${act.materia}</p>
                        <p class="mb-0 text-muted small mt-1">
                            <i class="fa-regular fa-calendar me-1"></i> ${fechaFormat} 
                            <i class="fa-regular fa-clock ms-2 me-1"></i> ${act.hora} hrs.
                        </p>
                        ${infoTelefono}
                    </div>
                    <div class="text-end">
                        <i class="fa-solid ${iconoTipo} fa-2x text-muted opacity-50 mb-3 d-block"></i>
                        <button class="btn btn-outline-success btn-sm rounded-pill fw-bold" onclick="completarActividad(${act.id})">
                            <i class="fa-solid fa-check me-1"></i> Entregada
                        </button>
                    </div>
                </div>
            </div>
        `;
        contenedor.innerHTML += htmlCard;
    });
}

// 6. Activar permisos de alertas en el PC
function activarNotificacionesEscritorio() {
    if (!("Notification" in window)) return alert("Tu navegador no soporta notificaciones de escritorio.");
    if (Notification.permission === "granted") return alert("Las notificaciones ya están activadas.");
    
    Notification.requestPermission().then(permission => {
        if (permission === "granted") new Notification("UTELVT", { body: "Alertas activadas.", icon: "logo.png" });
    });
}

// 7. Monitor Asíncrono de Alertas Minuto a Minuto
function iniciarMonitorDeNotificaciones() {
    setInterval(() => {
        if (listaActividades.length === 0) return;

        const ahora = new Date();
        let huboCambios = false;

        listaActividades.forEach(act => {
            const fechaLimite = new Date(`${act.fecha}T${act.hora}`);
            const diferenciaMs = fechaLimite - ahora;
            const minutosRestantes = Math.floor(diferenciaMs / 1000 / 60);

            // ALERTA: 1 Hora
            if (minutosRestantes === 60 && !act.alerta1Hora) {
                enviarSMS(act.telefono, `UTELVT RECORDATORIO: Tu tarea '${act.titulo}' vence en 1 HORA.`);
                act.alerta1Hora = true;
                huboCambios = true;
            }

            // ALERTA: Cada minuto en los últimos 5 minutos
            if (minutosRestantes <= 5 && minutosRestantes > 0) {
                if (act.minutoUltimaAlerta !== minutosRestantes) {
                    enviarSMS(act.telefono, `UTELVT URGENTE: Quedan solo ${minutosRestantes} MINUTOS para entregar '${act.titulo}'. ¡Súbela ya!`);
                    act.minutoUltimaAlerta = minutosRestantes; 
                    huboCambios = true;
                }
            }

            // ALERTA: Vencida
            if (diferenciaMs < 0 && !act.alertaVencida) {
                enviarSMS(act.telefono, `UTELVT AVISO: El plazo de '${act.titulo}' finalizó. TAREA ATRASADA.`);
                act.alertaVencida = true;
                huboCambios = true;
            }
        });

        if (huboCambios) {
            localStorage.setItem('utelvt_agenda', JSON.stringify(listaActividades));
            renderizarAgenda();
        }
    }, 5000); 
}

// 8. Simulador de SMS
function enviarSMS(numero, mensajeTexto) {
    if (!numero || numero.trim() === "") return; 
    alert(`📱 SIMULACIÓN SMS\n\nDestino: +593 ${numero}\n\nMensaje: ${mensajeTexto}`);
    if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Nuevo SMS de UTELVT", {
            body: mensajeTexto,
            icon: "logo.png"
        });
    }
}