// Buscamos el botón usando su id.
// document.getElementById("btnMensaje") devuelve el elemento HTML que tenga ese id.
const boton = document.getElementById("btnMensaje");

// Buscamos el formulario completo.
const formulario = document.getElementById("miFormulario");

// Buscamos el campo nombre.
const nombre = document.getElementById("nombre");

// Buscamos el campo correo.
const correo = document.getElementById("correo");

// Buscamos el párrafo donde mostraremos mensajes.
const mensajeFormulario = document.getElementById("mensajeFormulario");

/*
    addEventListener sirve para "escuchar" eventos.
    En este caso, queremos escuchar el evento "click" del botón.
*/
boton.addEventListener("click", function () {
    /*
        alert() muestra una ventana emergente.
        Aquí la usamos para comprobar que el botón sí funciona.
    */
    alert("Hola, este botón funciona correctamente.");
});

/*
    Ahora escuchamos el evento "submit" del formulario.
    Esto ocurre cuando el usuario intenta enviarlo.
*/
formulario.addEventListener("submit", function (event) {
    /*
        event.preventDefault() evita que el formulario recargue la página.
        Lo hacemos porque primero queremos validar los datos.
    */
    event.preventDefault();

    /*
        .value obtiene lo que el usuario escribió.
        .trim() elimina espacios vacíos al inicio y al final.
        Así evitamos que alguien escriba solo espacios.
    */
    if (nombre.value.trim() === "" || correo.value.trim() === "") {
        // Si algún campo está vacío, mostramos mensaje de error.
        mensajeFormulario.textContent = "Por favor, completa todos los campos.";

        // Cambiamos el color del mensaje a rojo.
        mensajeFormulario.style.color = "red";

        // return detiene la ejecución en este punto.
        return;
    }

    // Si ambos campos tienen información, mostramos mensaje de éxito.
    mensajeFormulario.textContent = "Formulario enviado correctamente.";

    // Cambiamos el color del mensaje a verde.
    mensajeFormulario.style.color = "green";
});