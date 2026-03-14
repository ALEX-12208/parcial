<?php
// Conexión con la BD
$conexion = new mysqli("localhost", "root", "", "taller_web")

// Verificar conexión
if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

// Capturar datos del formulario
$primer_nombre   = $_POST['primer_nombre'];
$segundo_nombre  = $_POST['segundo_nombre'];
$primer_apellido = $_POST['primer_apellido'];
$segundo_apellido= $_POST['segundo_apellido'];
$estrato         = $_POST['estrato'];
$fecha_nacimiento= $_POST['fecha_nacimiento'];

// Insertar en la tabla
$sql = "INSERT INTO socioeconomico (primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, estrato, fecha_nacimiento)
        VALUES ('$primer_nombre', '$segundo_nombre', '$primer_apellido', '$segundo_apellido', '$estrato', '$fecha_nacimiento')";

if ($conexion->query($sql) === TRUE) {
    echo "<h2 style='color:green;'>✅ Registro guardado con éxito</h2>";
    echo "<a href='index.html'>Volver al formulario</a>";
} else {
    echo "<h2 style='color:red;'>❌ Error: " . $conexion->error . "</h2>";
}

$conexion->close();
?>