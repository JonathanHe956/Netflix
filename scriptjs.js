function saluda() {
    var IDedad = document.getElementById("edad");
    var edad = parseInt(IDedad.value);
    document.write("<h1> Hola Mundo </h1>");
    alert("Hola Mundo");
    var nombre = prompt("¿Cómo te llamas?");
    document.write("<h2> Que tal " + nombre + " </h2>");
    if (edad >= 18) document.write("<h3> Eres mayor de edad</h3>");
    else document.write("<h3> Eres menor de edad</h3>");
}

function esPrimo(num) {
    if (num <= 1) return false;
    for (var i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function primo() {
    var parrafo = document.getElementById("resultado");
    var numero = parseInt(document.getElementById("numprimo").value);
    if (esPrimo(numero)) {
        parrafo.innerText = "El numero " + numero + " es primo";
        parrafo.style.color = "green";
        parrafo.style.fontWeight = "bold";
        parrafo.style.backgroundColor = "orange";
    } else {
        parrafo.innerText = "El numero " + numero + " no es primo";
        parrafo.style.color = "yellow";
        parrafo.style.fontWeight = "normal";
        parrafo.style.backgroundColor = "red";
    }
}

function busca() {
    var parrafo = document.getElementById("resulbusqueda");
    var texto = document.getElementById("texto").value;
    var buscar = document.getElementById("buscar").value;
    if (texto.length == 0 || buscar.length == 0) {
        parrafo.innerText = "No has escrito nada";
        parrafo.style.color = "red";
        parrafo.style.fontWeight = "bold";
        parrafo.style.backgroundColor = "yellow";
    } else {
        var nuevoTexto = texto.replaceAll(buscar, "<mark>" + buscar + "</mark>");
        parrafo.innerHTML = nuevoTexto;
        parrafo.style.color = "black";
        parrafo.style.fontWeight = "normal";
        parrafo.style.backgroundColor = "white";
    }
}

var turno = 0;
var tablero = ["", "", "", "", "", "", "", "", ""];

function gato(posicion) {
    if (tablero[posicion] !== "") {
        alert("Esa posición ya está ocupada");
        return;
    } else {
        if (turno % 2 === 0) {
            tablero[posicion] = "X";
            document.getElementById("img" + posicion).src = "https://c0.klipartz.com/pngpicture/509/800/gratis-png-organizacion-de-puertas-tic-cruz-thumbnail.png";
        } else {
            tablero[posicion] = "O";
            document.getElementById("img" + posicion).src = "https://static.vecteezy.com/system/resources/previews/014/318/431/non_2x/rubber-circle-toy-icon-cartoon-cat-pet-vector.jpg";
        }
        turno++;
        actualizarTurno();
        if (verificarGanador()) {
            // Si hay ganador o empate, deshabilitar más jugadas
            deshabilitarTablero();
        }
    }
}

function actualizarTurno() {
    var parrafoTurno = document.getElementById("turno");
    if (turno % 2 === 0) {
        parrafoTurno.innerText = "Jugador X";
    } else {
        parrafoTurno.innerText = "Jugador O";
    }
}

function verificarGanador() {
    const combinacionesGanadoras = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
        [0, 4, 8], [2, 4, 6]             // diagonales
    ];
    for (let combinacion of combinacionesGanadoras) {
        const [a, b, c] = combinacion;
        if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
            var parrafo = document.getElementById("ganador");
            parrafo.innerText = "El ganador es: " + tablero[a];
            return true;
        }
    }
    if (!tablero.includes("")) {
        var parrafo = document.getElementById("ganador");
        parrafo.innerText = "Empate";
        return true;
    }
    return false;
}

function deshabilitarTablero() {
    for (let i = 0; i < 9; i++) {
        document.getElementById("celda" + (i + 1)).onclick = null;
    }
}

function habilitarTablero() {
    for (let i = 0; i < 9; i++) {
        document.getElementById("celda" + (i + 1)).onclick = function () {
            gato(i);
        };
    }
}

function reiniciar() {
    tablero = ["", "", "", "", "", "", "", "", ""];
    turno = 0;
    for (let i = 0; i < 9; i++) {
        document.getElementById("img" + i).src = "https://www.publicdomainpictures.net/pictures/120000/nahled/white-texture-background.jpg";
    }
    var parrafo = document.getElementById("ganador");
    parrafo.innerText = "";
    actualizarTurno();
    habilitarTablero();
}
