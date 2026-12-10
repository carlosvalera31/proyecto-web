// Este código saluda al usuario cuando pone su nombre y pulsa un botón
document.getElementById("miBoton").onclick = function() {
    const nombre = document.getElementById("nombreInput").value;
    const mensaje = document.getElementById("mensaje");

    if (nombre) {
        mensaje.innerText = "¡Hola, " + nombre + "!";
    } else {
        mensaje.innerText = "Por favor, ingresa tu nombre.";
    }
};


// Variable para contar los segundos
let segundos = 0;

// Función para actualizar el temporizador
function actualizarTemporizador() {
    segundos++;
    document.getElementById("temporizador").innerText = segundos;
}

// Iniciar el temporizador
setInterval(actualizarTemporizador, 1000);