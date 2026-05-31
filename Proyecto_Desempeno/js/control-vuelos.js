// =============================================================================
//  🚀  SPACEX FLIGHT CONTROL CENTER
//  Centro de Control de Lanzamientos Espaciales
//
//  Proyecto de Desempeño · SENA Formación Complementaria 3406211
//  Módulo: JavaScript · Unidades 1 a 7
//
//  INSTRUCCIONES PARA EL APRENDIZ:
//  ─────────────────────────────────────────────────────────────────────────────
//  Este archivo está vacío. Tu tarea es implementar todas las funciones
//  necesarias para que la aplicación funcione de acuerdo al enunciado.
//
//  Pasos recomendados:
//    1. Lee el enunciado completo en ENUNCIADO.md
//    2. Abre spacex_control_vuelos.html en el navegador con F12 activo
//    3. Revisa el HTML para conocer los IDs disponibles
//    4. Revisa el CSS para conocer las clases que debes aplicar
//    5. Implementa las secciones de este archivo en orden
//
//  IMPORTANTE: No modifiques spacex_control_vuelos.html ni styles-vuelos.css
// =============================================================================


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 1 — ALMACÉN DE DATOS
//
//  Declara aquí las variables que guardarán el estado global de la aplicación:
//  la colección de lanzamientos registrados y cualquier variable de control
//  que necesites para el funcionamiento de la interfaz.
//
//  Piensa en qué tipo de estructura de datos es más apropiada para
//  mantener una lista de registros, cada uno con múltiples propiedades.
// ─────────────────────────────────────────────────────────────────────────────


let lanzamientos = [];
let siguienteId = 1;

const formulario = document.getElementById("form-lanzamiento");

const inputNombre = document.getElementById("input-nombre-serie");
const selectCohete = document.getElementById("select-tipo-cohete");
const inputFecha = document.getElementById("input-fecha-lanzamiento");
const inputObjetivo = document.getElementById("input-objetivo-mision");

formulario.addEventListener("submit", registrarLanzamiento);

function registrarLanzamiento(event) {

    event.preventDefault();

    const nombre = inputNombre.value;
    const tipo = selectCohete.value;
    const fecha = inputFecha.value;
    const objetivo = inputObjetivo.value;
    const idEdicion = inputIdEdicion.value;

    if (
        nombre === "" ||
        tipo === "" ||
        fecha === "" ||
        objetivo === ""
    ) {
        alert("Todos los campos son obligatorios");
        return;
    }

    // ───── MODO EDICIÓN ─────
    if (idEdicion !== "") {

        const lanzamiento = lanzamientos.find(item =>
            item.id === Number(idEdicion)
        );

        if (lanzamiento) {
            lanzamiento.nombreSerie = nombre;
            lanzamiento.tipoCohete = tipo;
            lanzamiento.fechaLanzamiento = fecha;
            lanzamiento.objetivoMision = objetivo;
        }

        inputIdEdicion.value = "";

        alert("Lanzamiento actualizado correctamente");
    }

    else {

        const lanzamiento = {
            id: generarId(),
            nombreSerie: nombre,
            tipoCohete: tipo,
            fechaLanzamiento: fecha,
            objetivoMision: objetivo,
            estado: "pendiente"
        };

        lanzamientos.push(lanzamiento);

        alert("Lanzamiento registrado correctamente");
    }

    renderizarLanzamientos();
    actualizarEstadisticas();
    formulario.reset();
}
// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 2 — FUNCIONES UTILITARIAS
//
//  Funciones de propósito general que pueden reutilizarse en distintas
//  partes del código. Considera qué operaciones se repiten frecuentemente
//  y valdría la pena encapsular como función auxiliar.
//
//  Por ejemplo: generar un identificador único para cada registro,
//  o transformar una fecha al formato que se mostrará en las tarjetas.
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// SECCIÓN 2 — FUNCIONES UTILITARIAS
// ─────────────────────────────────────────────────────────────

function generarId() {

    const id = siguienteId;

    siguienteId++;

    return id;
}

function formatearFecha(fecha) {

    const fechaObjeto = new Date(fecha);

    return fechaObjeto.toLocaleString();
}

// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 3 — RENDERIZADO DE TARJETAS
//
//  Funciones que leen el almacén de datos y convierten cada lanzamiento
//  en un elemento HTML visible dentro del contenedor del grid.
//
//  La tarjeta debe construirse como un elemento del DOM con la estructura
//  documentada en el archivo HTML. Revisa los comentarios del grid para
//  conocer exactamente qué clases y atributos debe tener cada parte.
//
//  IDs relevantes del HTML:
//    · #grid-lanzamientos  → contenedor donde se insertan las tarjetas
//    · #estado-vacio       → se muestra cuando no hay tarjetas
//    · #contador-visibles  → muestra cuántas tarjetas son visibles
//    · #contador-lanzamientos → contador de vuelos en la topbar
// ─────────────────────────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 3 — RENDERIZADO DE TARJETAS
// ─────────────────────────────────────────────────────────────────────────────

const gridLanzamientos = document.getElementById("grid-lanzamientos");
const estadoVacio = document.getElementById("estado-vacio");

const contadorVisibles = document.getElementById("contador-visibles");
const contadorLanzamientos = document.getElementById("contador-lanzamientos");

function crearTarjeta(lanzamiento) {

    const tarjeta = document.createElement("article");

    tarjeta.className =
        `organism-launch-card organism-launch-card--${lanzamiento.estado}`;

    tarjeta.dataset.id = lanzamiento.id;
    tarjeta.dataset.tipo = lanzamiento.tipoCohete;
    tarjeta.dataset.estado = lanzamiento.estado;

    tarjeta.innerHTML = `
        <div class="molecule-card-header">  
            <span class="molecule-card-header__id atom-mono">
                ID-${lanzamiento.id}
            </span>

            <span class="atom-badge atom-badge--${lanzamiento.estado}">
                ${lanzamiento.estado.toUpperCase()}
            </span>
        </div>

        <div class="molecule-card-body">
            <div class="molecule-card-body__name">
                ${lanzamiento.nombreSerie}
            </div>

            <div class="molecule-card-body__type">
                ${lanzamiento.tipoCohete}
            </div>

            <div class="molecule-card-body__objective">
                ${lanzamiento.objetivoMision}
            </div>

            <div class="molecule-card-body__date atom-mono">
                ${formatearFecha(lanzamiento.fechaLanzamiento)}
            </div>
        </div>

        <div class="molecule-card-footer">
            <button
                class="atom-btn atom-btn--secondary atom-btn--sm"
                data-action="editar"
                data-id="${lanzamiento.id}">
                EDITAR
            </button>

            <button
                class="atom-btn atom-btn--danger atom-btn--sm"
                data-action="cancelar"
                data-id="${lanzamiento.id}">
                CANCELAR
            </button>
        </div>
    `;

    configurarHoverTarjeta(tarjeta);
    
    return tarjeta;
}

function renderizarLanzamientos() {

    gridLanzamientos.innerHTML = "";

    if (lanzamientos.length === 0) {

        gridLanzamientos.appendChild(estadoVacio);

        contadorVisibles.textContent = "0 REGISTROS";
        contadorLanzamientos.textContent = "0";

        return;
    }

    lanzamientos.forEach(function(lanzamiento) {

        const tarjeta = crearTarjeta(lanzamiento);

        gridLanzamientos.appendChild(tarjeta);

    });

    contadorVisibles.textContent =
        `${lanzamientos.length} REGISTROS`;

    contadorLanzamientos.textContent =
        lanzamientos.length;
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 4 — ANIMACIONES DE TARJETAS (HOVER)
//
//  Cada tarjeta creada debe escuchar eventos del cursor y responder
//  aplicando o removiendo la clase CSS que activa la animación.
//
//  La clase de activación está definida en el archivo de estilos.
//  El CSS ya tiene la transición configurada para entrada y salida.
//
//  Eventos que debes capturar en cada tarjeta:
//    · mouseover  → activar el estado de hover
//    · mouseout   → desactivar el estado de hover
// ─────────────────────────────────────────────────────────────────────────────


function configurarHoverTarjeta(tarjeta) {

    tarjeta.addEventListener("mouseover", function () {

        tarjeta.classList.add("is-hovered");

    });

    tarjeta.addEventListener("mouseout", function () {

        tarjeta.classList.remove("is-hovered");

    });

}

// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 5 — FORMULARIO: REGISTRO Y EDICIÓN
//
//  Función que responde al evento de envío del formulario.
//  Debe leer el valor de cada campo, verificar que no estén vacíos,
//  construir el objeto del lanzamiento y añadirlo al almacén.
//  Si el campo oculto de edición contiene un ID, debe actualizar el
//  registro existente en lugar de crear uno nuevo.
//
//  IDs relevantes del HTML:
//    · #form-lanzamiento        → el elemento <form>
//    · #input-nombre-serie      → campo texto nombre
//    · #select-tipo-cohete      → campo selección tipo
//    · #input-fecha-lanzamiento → campo fecha y hora
//    · #input-objetivo-mision   → campo texto objetivo
//    · #input-id-edicion        → campo oculto con el ID en modo edición
//    · #btn-registrar           → botón principal del formulario
//    · #btn-cancelar-edicion    → botón para salir del modo edición
// ─────────────────────────────────────────────────────────────────────────────

const inputIdEdicion = document.getElementById("input-id-edicion");

const btnRegistrar = document.getElementById("btn-registrar");

const btnCancelarEdicion =
    document.getElementById("btn-cancelar-edicion");


function cargarFormularioEdicion(lanzamiento) {

    inputNombre.value = lanzamiento.nombreSerie;

    selectCohete.value = lanzamiento.tipoCohete;

    inputFecha.value = lanzamiento.fechaLanzamiento;

    inputObjetivo.value = lanzamiento.objetivoMision;

    inputIdEdicion.value = lanzamiento.id;

    btnRegistrar.textContent =
        "ACTUALIZAR LANZAMIENTO";

    btnCancelarEdicion.style.display =
        "block";

}


function limpiarFormulario() {

    formulario.reset();

    inputIdEdicion.value = "";

    btnRegistrar.textContent =
        "REGISTRAR LANZAMIENTO";

    btnCancelarEdicion.style.display =
        "none";

}

// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 6 — CAMBIOS DE ESTADO
//
//  Funciones que modifican un lanzamiento existente:
//    · Modo edición: cargar los datos del registro en el formulario
//    · Cancelación: cambiar el estado del registro a "cancelado"
//
//  Las tarjetas tienen botones con los atributos data-id y data-action.
//  Puedes usar estos atributos para saber qué registro modificar y
//  qué acción ejecutar cuando el usuario hace clic.
// ─────────────────────────────────────────────────────────────────────────────
gridLanzamientos.addEventListener("click", function (event) {

    const boton = event.target;

    const accion = boton.dataset.action;
    const id = Number(boton.dataset.id);

    if (!accion || !id) {
        return;
    }

    if (accion === "editar") {

        const lanzamiento = lanzamientos.find(function (item) {
            return item.id === id;
        });

        if (lanzamiento) {
            cargarFormularioEdicion(lanzamiento);
        }
    }

    if (accion === "cancelar") {

        const lanzamiento = lanzamientos.find(function (item) {
            return item.id === id;
        });

        if (lanzamiento) {

            if (lanzamiento.estado !== "pendiente") {
                alert("Solo se pueden cancelar lanzamientos pendientes");
                return;
            }

            lanzamiento.estado = "cancelado";

            renderizarLanzamientos();
            actualizarEstadisticas();
        }
    }

});

// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 7 — FILTRADO POR ESTADO
//
//  Funciones que muestran u ocultan tarjetas según el filtro activo.
//  Al aplicar un filtro, solo deben verse las tarjetas que coincidan
//  con el estado seleccionado. El botón activo debe marcarse visualmente.
//
//  IDs relevantes del HTML:
//    · #grupo-filtros  → contenedor de los botones de filtro
//
//  Atributo en los botones de filtro: data-filter
//  Valores posibles: "todos" · "pendiente" · "lanzado" · "cancelado"
//
//  Clase CSS del botón activo: atom-btn--filter-active
// ─────────────────────────────────────────────────────────────────────────────
const grupoFiltros = document.getElementById("grupo-filtros");

grupoFiltros.addEventListener("click", function (event) {

    const boton = event.target;

    const filtro = boton.dataset.filter;

    if (!filtro) {
        return;
    }

    const botones = grupoFiltros.querySelectorAll("[data-filter]");

    botones.forEach(function (btn) {

        btn.classList.remove("atom-btn--filter-active");

    });

    boton.classList.add("atom-btn--filter-active");

    aplicarFiltro(filtro);

});

function aplicarFiltro(filtro) {

    const tarjetas =
        gridLanzamientos.querySelectorAll(".organism-launch-card");

    let visibles = 0;

    tarjetas.forEach(function (tarjeta) {

        if (
            filtro === "todos" ||
            tarjeta.dataset.estado === filtro
        ) {

            tarjeta.style.display = "";

            visibles++;

        } else {

            tarjeta.style.display = "none";

        }

    });

    contadorVisibles.textContent =
        `${visibles} REGISTROS`;

}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 8 — RELOJ Y MONITOREO AUTOMÁTICO
//
//  Un intervalo de tiempo que se ejecuta cada segundo y realiza dos tareas:
//
//    Tarea A: Reloj en tiempo real
//      Obtener la hora actual en UTC y mostrarla en el elemento del reloj
//      usando el formato HH:MM:SSZ (horas, minutos, segundos + letra Z).
//
//    Tarea B: Detección automática de lanzamientos
//      Recorrer el almacén y buscar registros con estado "pendiente"
//      cuya fecha programada ya se haya alcanzado o superado.
//      Cuando se detecte uno, cambiar su estado a "lanzado" y
//      actualizar la vista para reflejar el cambio.
//
//  ID relevante del HTML:
//    · #reloj-principal → elemento donde se despliega la hora
// ─────────────────────────────────────────────────────────────────────────────
const relojPrincipal =
    document.getElementById("reloj-principal");

setInterval(function () {

    const ahora = new Date();

    const horas =
        String(ahora.getUTCHours()).padStart(2, "0");

    const minutos =
        String(ahora.getUTCMinutes()).padStart(2, "0");

    const segundos =
        String(ahora.getUTCSeconds()).padStart(2, "0");

    relojPrincipal.textContent =
        `${horas}:${minutos}:${segundos}Z`;


    let cambios = false;

    lanzamientos.forEach(function (lanzamiento) {

        const fechaProgramada =
            new Date(lanzamiento.fechaLanzamiento);

        if (
            lanzamiento.estado === "pendiente" &&
            fechaProgramada <= ahora
        ) {

            lanzamiento.estado = "lanzado";

            cambios = true;

        }

    });

    if (cambios) {

        renderizarLanzamientos();

    }

}, 1000);


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 9 — ESTADÍSTICAS
//
//  Función que recorre el almacén, cuenta los registros por estado
//  y actualiza los elementos del panel de estadísticas con los totales.
//
//  IDs relevantes del HTML:
//    · #stat-pendientes  → contador de lanzamientos pendientes
//    · #stat-lanzados    → contador de lanzamientos ejecutados
//    · #stat-cancelados  → contador de lanzamientos cancelados
//    · #stat-total       → total de registros en el sistema
// ─────────────────────────────────────────────────────────────────────────────
const statPendientes = document.getElementById("stat-pendientes");
const statLanzados = document.getElementById("stat-lanzados");
const statCancelados = document.getElementById("stat-cancelados");
const statTotal = document.getElementById("stat-total");

function actualizarEstadisticas() {

    let pendientes = 0;
    let lanzados = 0;
    let cancelados = 0;

    lanzamientos.forEach(function(lanzamiento) {

        if (lanzamiento.estado === "pendiente") {
            pendientes++;
        }

        else if (lanzamiento.estado === "lanzado") {
            lanzados++;
        }

        else if (lanzamiento.estado === "cancelado") {
            cancelados++;
        }

    });

    statPendientes.textContent = pendientes;
    statLanzados.textContent = lanzados;
    statCancelados.textContent = cancelados;
    statTotal.textContent = lanzamientos.length;

}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 10 — INICIALIZACIÓN
//
//  Punto de arranque de la aplicación. Todo el código que necesita
//  interactuar con elementos del DOM debe ejecutarse aquí, dentro de
//  un mecanismo que garantice que la página ya terminó de cargar.
//
//  Desde aquí debes:
//    · Conectar los eventos del formulario y los botones
//    · Iniciar el intervalo del reloj y el monitor automático
//    · Hacer el primer renderizado y actualizar las estadísticas
// ─────────────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {

    renderizarLanzamientos();

    actualizarEstadisticas();

});