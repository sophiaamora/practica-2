alert("JavaScript funcionando");

const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let contacto = document.getElementById("contacto").value.trim();
    let fecha = document.getElementById("fecha").value;
    let personas = document.getElementById("personas").value;
    let comentarios = document.getElementById("comentarios").value.trim();

    mensaje.innerHTML = "";

    if (nombre === "") {
        mostrarError("Debe ingresar un nombre.");
        return;
    }

    const telefonoValido = /^[0-9]{8}$/;

    if (!telefonoValido.test(contacto)) {
        mostrarError("El contacto debe contener 8 números.");
        return;
    }

    if (fecha === "") {
        mostrarError("Debe seleccionar una fecha.");
        return;
    }

    let fechaActual = new Date();
    fechaActual.setHours(0, 0, 0, 0);

    let fechaReserva = new Date(fecha);

    if (fechaReserva < fechaActual) {
        mostrarError("La fecha no puede ser anterior al día actual.");
        return;
    }

    if (personas <= 0 || personas === "") {
        mostrarError("El número de personas debe ser mayor que cero.");
        return;
    }

    if (comentarios === "") {
        mostrarError("Debe ingresar una descripción del trabajo.");
        return;
    }

    mensaje.innerHTML = `
        <div class="confirmacion">
            <h3>Solicitud enviada correctamente</h3>
            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Contacto:</strong> ${contacto}</p>
            <p><strong>Fecha:</strong> ${fecha}</p>
            <p><strong>Personas:</strong> ${personas}</p>
            <p><strong>Descripción:</strong> ${comentarios}</p>
        </div>
    `;

    formulario.reset();
});

function mostrarError(texto) {
    mensaje.innerHTML = `
        <div class="error">
            ${texto}
        </div>
    `;
}
