// --- VARIABLES GLOBALES ---
let puntaje = 0, ganadas = 0, perdidas = 0;
let vidas = 0, palabraActual = "", oculta = [];
let preguntaActual = {};

// --- AUDIOS ---
const audioCorrecta = new Audio('assets/audio/letracorrecta.mp3');
const audioIncorrecta = new Audio('assets/audio/letraincorrecta.mp3');
const audioGana = new Audio('assets/audio/partidaganada.mp3');
const audioPierde = new Audio('assets/audio/partidaperdida.mp3');

// --- ELEMENTOS DEL DOM ---
const pantallaPrincipal = document.getElementById('pantalla-principal');
const pantallaRetro = document.getElementById('pantalla-retroalimentacion');
const pantallaAgradecimiento = document.getElementById('pantalla-agradecimiento');

// --- INICIAR PARTIDA ---
function iniciarPartida() {
    // Seleccionar pregunta aleatoria
    preguntaActual = preguntas[Math.floor(Math.random() * preguntas.length)];
    palabraActual = preguntaActual.palabra.toUpperCase();
    
    // Preparar palabra oculta
    oculta = palabraActual.split('').map(letra => letra === " " ? " " : "_");
    
    // Regla de vidas (traducida de tu Python)
    let cantidadLetras = palabraActual.replace(/ /g, "").length;
    vidas = cantidadLetras > 5 ? 12 : 6;

    // Actualizar UI
    document.getElementById('categoria-txt').innerText = preguntaActual.categoria;
    document.getElementById('enunciado-txt').innerText = preguntaActual.enunciado;
    document.getElementById('vidas-txt').innerText = vidas;
    document.getElementById('puntaje-txt').innerText = puntaje;
    
    actualizarPalabraOculta();
    generarTeclado();
    cambiarPantalla(pantallaPrincipal);
}

// --- ACTUALIZAR TABLERO ---
function actualizarPalabraOculta() {
    const contenedor = document.getElementById('palabra-oculta');
    contenedor.innerHTML = "";
    oculta.forEach(letra => {
        let div = document.createElement('div');
        div.className = 'letra-box';
        // Si es un espacio, quitamos la línea de abajo
        if (letra === " ") div.style.borderBottom = "none"; 
        div.innerText = letra === "_" ? "" : letra;
        contenedor.appendChild(div);
    });
}

function generarTeclado() {
    const teclado = document.getElementById('teclado');
    teclado.innerHTML = "";
    const alfabeto = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split('');
    
    alfabeto.forEach(letra => {
        let btn = document.createElement('button');
        btn.className = 'tecla';
        btn.innerText = letra;
        btn.onclick = () => manejarIntento(letra, btn);
        teclado.appendChild(btn);
    });
}

// --- LÓGICA DE JUEGO ---
function manejarIntento(letra, boton) {
    boton.disabled = true; // Deshabilitar tecla usada
    
    if (palabraActual.includes(letra)) {
        // Letra Correcta
        audioCorrecta.play();
        for (let i = 0; i < palabraActual.length; i++) {
            if (palabraActual[i] === letra) oculta[i] = letra;
        }
        actualizarPalabraOculta();
        verificarFinJuego();
    } else {
        // Letra Incorrecta
        audioIncorrecta.play();
        vidas--;
        document.getElementById('vidas-txt').innerText = vidas;
        verificarFinJuego();
    }
}

function verificarFinJuego() {
    if (!oculta.includes("_")) {
        // Ganó
        puntaje += 10;
        ganadas++;
        mostrarRetroalimentacion(true);
    } else if (vidas === 0) {
        // Perdió
        perdidas++;
        mostrarRetroalimentacion(false);
    }
}

// --- MANEJO DE PANTALLAS ---
function mostrarRetroalimentacion(gano) {
    if (gano) {
        audioGana.play();
        document.getElementById('resultado-titulo').innerText = "¡Ganaste!";
        document.getElementById('resultado-titulo').style.color = "var(--success)";
    } else {
        audioPierde.play();
        document.getElementById('resultado-titulo').innerText = "Perdiste";
        document.getElementById('resultado-titulo').style.color = "var(--danger)";
    }
    
    document.getElementById('palabra-revelada').innerText = palabraActual;
    document.getElementById('retroalimentacion-txt').innerText = preguntaActual.retroalimentacion;
    
    cambiarPantalla(pantallaRetro);
}

function mostrarAgradecimiento() {
    document.getElementById('puntaje-final').innerText = puntaje;
    document.getElementById('ganadas-final').innerText = ganadas;
    document.getElementById('perdidas-final').innerText = perdidas;
    cambiarPantalla(pantallaAgradecimiento);
}

function reiniciarTodo() {
    puntaje = 0; ganadas = 0; perdidas = 0;
    iniciarPartida();
}

function cambiarPantalla(pantallaActiva) {
    pantallaPrincipal.classList.remove('activa');
    pantallaRetro.classList.remove('activa');
    pantallaAgradecimiento.classList.remove('activa');
    
    pantallaPrincipal.classList.add('oculta');
    pantallaRetro.classList.add('oculta');
    pantallaAgradecimiento.classList.add('oculta');

    pantallaActiva.classList.remove('oculta');
    pantallaActiva.classList.add('activa');
}

// --- EVENTOS DE BOTONES ---
document.getElementById('btn-si').addEventListener('click', iniciarPartida);
document.getElementById('btn-no').addEventListener('click', mostrarAgradecimiento);
document.getElementById('btn-volver-jugar').addEventListener('click', reiniciarTodo);

// Iniciar primer juego al cargar
window.onload = iniciarPartida;