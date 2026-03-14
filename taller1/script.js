document.getElementById("formSocio").addEventListener("submit", function(event) {
    let nombre = document.getElementById("primer_nombre").value.trim();
    let apellido = document.getElementById("primer_apellido").value.trim();
    let estrato = document.getElementById("estrato").value.trim();

    if (nombre === "" || apellido === "" || estrato === "") {
        alert("Por favor completa todos los campos obligatorios (*)");
        event.preventDefault(); // Evita enviar el formulario
    }
});