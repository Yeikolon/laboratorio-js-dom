const btnAgregar = document.getElementById("btnAgregar");
const btnLimpiar = document.getElementById("btnLimpiar")

btnAgregar.addEventListener("click", agregarEstudiante);
btnLimpiar.addEventListener("click", limpiarTabla);

let contadorEstudiantes = 0;

function agregarEstudiante(){
    const estudiante = obtenerDatosFormulario();

    if(!validarEstudiante(estudiante)){
        mostrarMensaje("Debe completar todos los campos.", "warning");
        return;
    }

    contadorEstudiantes++;

    agregarFilaTabla(estudiante);
    actualizarTotal();
    limpiarFormulario();
    mostrarMensaje("Estudiante agregado correctamente", "success");
}

function obtenerDatosFormulario(){
    const nombre = document.getElementById("nombre").value.trim();
    const carrera = document.getElementById("carrera").value;
    const semestre = document.getElementById("semestre").value;

    const estudiante = {
        nombre: nombre,
        carrera: carrera,
        semestre: semestre
    };

    return estudiante
}

function validarEstudiante(estudiante){
    if(estudiante.nombre === "" || estudiante.carrera === "" || estudiante.semestre === ""){
        return false;
    }
    return true;
}

function agregarFilaTabla(estudiante){
    const cuerpoTabla = document.getElementById("cuerpoTabla");
    const fila = document.createElement("tr");

    const columnaNumero = document.createElement("td");
    columnaNumero.textContent = contadorEstudiantes;

    const columnaNombre = document.createElement("td");
    columnaNombre.textContent = estudiante.nombre;

    const columnaCarrera = document.createElement("td");
    columnaCarrera.textContent = estudiante.carrera;

    const columnaSemestre = document.createElement("td");
    columnaSemestre.textContent = estudiante.semestre;

    fila.appendChild(columnaNumero);
    fila.appendChild(columnaNombre);
    fila.appendChild(columnaCarrera)
    fila.appendChild(columnaSemestre);

    cuerpoTabla.appendChild(fila);
}

function actualizarTotal(){
    document.getElementById("totalEstudiantes").textContent = contadorEstudiantes;
}

function limpiarFormulario(){
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("semestre").value = "";
}

function limpiarTabla(){
    document.getElementById("cuerpoTabla").innerHTML = "";
    contadorEstudiantes = 0;
    actualizarTotal();
    mostrarMensaje("Tabla limpiada correctamente", "secondary");
}

function mostrarMensaje(texto, tipo){
    const mensaje = document.getElementById("mensaje");
    mensaje.className = `alert alert-${tipo} mt-3`;
    mensaje.textContent = texto;
}