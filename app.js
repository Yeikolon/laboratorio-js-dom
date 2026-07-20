const btnAgregar = document.getElementById("btnAgregar");
const btnLimpiar = document.getElementById("btnLimpiar")
const btnVerJSON = document.getElementById("btnVerJSON");
const btnEliminarConfirmado = document.getElementById("confirmar");
const btnBuscar = document.getElementById("btnBuscar");
const btnLimpiarBusqueda = document.getElementById("btnLimpiarBusqueda");
const btnFiltrar = document.getElementById("filtrar");

btnAgregar.addEventListener("click", agregarEstudiante);
btnLimpiar.addEventListener("click", limpiarTabla);
btnVerJSON.addEventListener("click", mostrarModalJSON);
btnEliminarConfirmado.addEventListener("click", eliminarEstudiante);
btnBuscar.addEventListener("click", buscarEstudiante);
btnLimpiarBusqueda.addEventListener("click", LimpiarBusqueda)
btnFiltrar.addEventListener("click", filtrarCarrera);

let estudiantesRegistrados = [];
let indiceEdicion = null
let indiceEliminar = null;
let contador = 0;

function agregarEstudiante(){
    const estudiante = obtenerDatosFormulario();

    if(!validarEstudiante(estudiante)){
        mostrarMensaje("Debe completar todos los campos.", "warning");
        return;
    }

    if(indiceEdicion === null){
        estudiantesRegistrados.push(estudiante)
        mostrarMensaje("Estudiante agregado correctamente", "success");
    }else{
        estudiantesRegistrados[indiceEdicion] = estudiante;

        document.getElementById("btnAgregar").textContent = "Agregar Estudiante";
        document.getElementById("btnAgregar").className = "btn btn-primary"

        indiceEdicion = null;

        mostrarMensaje("Estudiante actualizado correctamente", "success")
    }

    agregarFilaTabla(estudiantesRegistrados);
    actualizarTotal();
    limpiarFormulario();
    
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

function agregarFilaTabla(estudiantesRegistrados){
    const cuerpoTabla = document.getElementById("cuerpoTabla");
    cuerpoTabla.innerHTML = "";

    estudiantesRegistrados.forEach((estudiantez, index) => {
        const fila = document.createElement("tr");

        const columnaNumero = document.createElement("td");
        columnaNumero.textContent = index + 1;

        const columnaNombre = document.createElement("td");
        columnaNombre.textContent = estudiantez.nombre

        const columnaCarrera = document.createElement("td");
        columnaCarrera.textContent = estudiantez.carrera;

        const columnaSemestre = document.createElement("td");
        columnaSemestre.textContent = estudiantez.semestre;

        const columnaAcciones = document.createElement("td");

        const botonConsultar = document.createElement("button");
        botonConsultar.textContent = "Consultar"
        botonConsultar.className = "btn btn-info me-1";
        botonConsultar.addEventListener("click", function(){
            consultarEstudiante(index);
        })

        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";
        botonEditar.className = "btn btn-warning me-1";
        botonEditar.addEventListener("click", function(){
            editarEstudiante(index);
        })

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.className = "btn btn-danger me-1";
        botonEliminar.addEventListener("click", function(){
            confirmacionEliminar(index);
        })

        columnaAcciones.appendChild(botonConsultar);
        columnaAcciones.appendChild(botonEditar);
        columnaAcciones.appendChild(botonEliminar);

        fila.appendChild(columnaNumero);
        fila.appendChild(columnaNombre);
        fila.appendChild(columnaCarrera)
        fila.appendChild(columnaSemestre);
        fila.appendChild(columnaAcciones);

        cuerpoTabla.appendChild(fila);
    });
}

function actualizarTotal(){
    document.getElementById("totalEstudiantes").textContent = estudiantesRegistrados.length;
    contador = estudiantesRegistrados.length;
}

function limpiarFormulario(){
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("semestre").value = "";
}

function limpiarTabla(){
    document.getElementById("cuerpoTabla").innerHTML = "";
    estudiantesRegistrados = [];
    actualizarTotal();
    mostrarMensaje("Tabla limpiada correctamente", "secondary");
}

function mostrarMensaje(texto, tipo){
    const mensaje = document.getElementById("mensaje");
    mensaje.className = `alert alert-${tipo} mt-3`;
    mensaje.textContent = texto;
}

function consultarEstudiante(index){
    const estudiante = estudiantesRegistrados[index];

    const jsonEstudiante = JSON.stringify(estudiante, null, 2);
    document.getElementById("contenidoJSON").textContent = jsonEstudiante;
    document.getElementById("modalJSONLabel").textContent = `Datos de ${estudiante.nombre}`;
    const modal = new bootstrap.Modal(document.getElementById('modalJSON'));
    modal.show();
}

function mostrarModalJSON() {
  const contenidoJSON = document.getElementById("contenidoJSON");
  document.getElementById("modalJSONLabel").textContent = `Datos de todos los estudiantes`;

  if (estudiantesRegistrados.length === 0) {
    contenidoJSON.textContent = "No existen estudiantes registrados.";
  } else {
    contenidoJSON.textContent = JSON.stringify(estudiantesRegistrados, null, 2);
  }

  const modal = new bootstrap.Modal(document.getElementById("modalJSON"));
  modal.show();
}

function editarEstudiante(index){
    indiceEdicion = index;

    document.getElementById("nombre").value = estudiantesRegistrados[index].nombre;
    document.getElementById("carrera").value = estudiantesRegistrados[index].carrera;
    document.getElementById("semestre").value = estudiantesRegistrados[index].semestre;

    document.getElementById("btnAgregar").textContent = "Actualizar estudiante";
    document.getElementById("btnAgregar").className = "btn btn-warning"
    
    mostrarMensaje(`Editando: ${estudiantesRegistrados[index].nombre}`, "warning");
}

function confirmacionEliminar(index){
    indiceEliminar = index;

    const confirmacion = document.getElementById("modalEliminar");
    document.getElementById("modalEliminarLabel").textContent = `¿Estas seguro de eliminar a ${estudiantesRegistrados[indiceEliminar].nombre}?`

    const modal = new bootstrap.Modal(document.getElementById("modalEliminar"))
    modal.show();
}

function eliminarEstudiante(){
    const eliminado = estudiantesRegistrados[indiceEliminar];

    estudiantesRegistrados.splice(indiceEliminar, 1);

    if(indiceEdicion === indiceEliminar){
        indiceEdicion = null;
        document.getElementById("btnAgregar").textContent = "Agregar estudiante";
        document.getElementById("btnAgregar").className = "btn btn-primary"
        limpiarFormulario();
    }

    mostrarMensaje(`${estudiantesRegistrados[indiceEliminar].nombre} eliminado correctamente`)
    agregarFilaTabla(estudiantesRegistrados);
    actualizarTotal();
    

    const modal = bootstrap.Modal.getInstance(document.getElementById("modalEliminar"));
    modal.hide();

    indiceEliminar = null;
}

function LimpiarBusqueda(){
    document.getElementById("buscar").value = "";
    agregarFilaTabla(estudiantesRegistrados);
    actualizarTotal();
    mostrarMensaje("Busqueda limpiada", "success")
}

function buscarEstudiante(){
    let encontrado = false;
    let valor = [];
    const buscado = document.getElementById("buscar").value.trim();

    if(buscado === ""){
        mostrarMensaje("Por favor ingrese algun valor a buscar", "warning");
        return;
    }

    for(let estudiantez of estudiantesRegistrados){
        if(buscado === estudiantez.nombre || buscado === estudiantez.carrera || buscado === estudiantez.semestre){
            encontrado = true;
            valor.push(estudiantez)
        }
    }

    document.getElementById("cuerpoTabla").innerHTML = "";
    if(encontrado){
        agregarFilaTabla(valor);
        document.getElementById("totalEstudiantes").textContent = valor.length;
        mostrarMensaje("Resultados:", "success");
    }else{
        mostrarMensaje("No se encontraron resultados", "danger")
        document.getElementById("totalEstudiantes").textContent = 0;
    }
}

function filtrarCarrera(){
    const filtro = document.getElementById("filtro").value;

    if(filtro === "Todas"){
        agregarFilaTabla(estudiantesRegistrados);
        return;
    }

    let resultados = [];

    for(let estudiantez of estudiantesRegistrados){
        if(filtro === estudiantez.carrera){
            resultados.push(estudiantez);
        }
    }

    document.getElementById("cuerpoTabla").innerHTML = "";
    mostrarMensaje("Resultados", "success");
    agregarFilaTabla(resultados)
}