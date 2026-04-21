// Funciones auxiliares para mostrar y limpiar errores visuales
function mostrarError(idWrap, idError, mensaje) {
    document.getElementById(idError).innerText = mensaje;
    document.getElementById(idError).classList.add("mostrar-error");
    document.getElementById(idWrap).classList.add("borde-error");
}

function limpiarErrores() {
    let mensajes = document.querySelectorAll(".error-msg");
    let bordes = document.querySelectorAll(".input-wrap");
    
    for (let i = 0; i < mensajes.length; i++) {
        mensajes[i].innerText = "";
        mensajes[i].classList.remove("mostrar-error");
    }
    for (let i = 0; i < bordes.length; i++) {
        bordes[i].classList.remove("borde-error");
    }
}

function calcular() {
    limpiarErrores(); // Limpiar validaciones previas
    let formularioValido = true;

    // 1. Validar Ingresos (Obligatorio, mayor a 0)
    let ingresosStr = document.getElementById("txtIngresos").value;
    let ingresos = parseFloat(ingresosStr);
    
    if (ingresosStr.trim() === "") {
        mostrarError("wrapIngresos", "errIngresos", "Campo obligatorio");
        formularioValido = false;
    } else if (ingresos <= 0) {
        mostrarError("wrapIngresos", "errIngresos", "Debe ser mayor a 0");
        formularioValido = false;
    }

    // 2. Validar Egresos (No obligatorios, pero si se llenan no pueden ser negativos)
    let arriendoStr = document.getElementById("txtArriendo").value;
    let alimentacionStr = document.getElementById("txtAlimentacion").value;
    let variosStr = document.getElementById("txtVarios").value;

    let arriendo = arriendoStr === "" ? 0 : parseFloat(arriendoStr);
    let alimentacion = alimentacionStr === "" ? 0 : parseFloat(alimentacionStr);
    let varios = variosStr === "" ? 0 : parseFloat(variosStr);

    if (arriendo < 0) { mostrarError("wrapArriendo", "errArriendo", "No valores negativos"); formularioValido = false; }
    if (alimentacion < 0) { mostrarError("wrapAlimentacion", "errAlimentacion", "No valores negativos"); formularioValido = false; }
    if (varios < 0) { mostrarError("wrapVarios", "errVarios", "No valores negativos"); formularioValido = false; }

    // 3. Validar Monto (Obligatorio, Min 500, Max 50000)
    let montoStr = document.getElementById("txtMonto").value;
    let monto = parseFloat(montoStr);
    if (montoStr.trim() === "") {
        mostrarError("wrapMonto", "errMonto", "Campo obligatorio");
        formularioValido = false;
    } else if (monto < 500 || monto > 50000) {
        mostrarError("wrapMonto", "errMonto", "Monto debe estar entre $500 y $50,000");
        formularioValido = false;
    }

    // 4. Validar Plazo (Obligatorio, 1 a 30 años)
    let plazoStr = document.getElementById("txtPlazo").value;
    let plazo = parseInt(plazoStr);
    if (plazoStr.trim() === "") {
        mostrarError("wrapPlazo", "errPlazo", "Campo obligatorio");
        formularioValido = false;
    } else if (plazo < 1 || plazo > 30) {
        mostrarError("wrapPlazo", "errPlazo", "Plazo debe ser entre 1 y 30 años");
        formularioValido = false;
    }

    // 5. Validar Tasa (Obligatorio, 1 a 30 %)
    let tasaStr = document.getElementById("txtTasaInteres").value;
    let tasa = parseFloat(tasaStr);
    if (tasaStr.trim() === "") {
        mostrarError("wrapTasa", "errTasa", "Campo obligatorio");
        formularioValido = false;
    } else if (tasa < 1 || tasa > 30) {
        mostrarError("wrapTasa", "errTasa", "La tasa debe ser entre 1% y 30%");
        formularioValido = false;
    }

    // SI HAY ERRORES, DETENEMOS LA EJECUCIÓN AQUÍ
    if (formularioValido === false) {
        return; 
    }

    // --- PROCESO NORMAL SI TODO ESTÁ CORRECTO ---
    let totalEgresos = arriendo + alimentacion + varios;
    document.getElementById("spnTotalEgresos").textContent = "USD " + totalEgresos.toFixed(2);

    let disponible = calcularDisponible(ingresos, totalEgresos);
    document.getElementById("spnDisponible").textContent = "USD " + disponible.toFixed(2);

    let capacidadPago = calcularCapacidadPago(disponible);
    document.getElementById("spnCapacidadPago").textContent = "USD " + capacidadPago.toFixed(2);

    let interes = calcularInteresSimple(monto, tasa, plazo);
    document.getElementById("spnInteresPagar").textContent = "USD " + interes.toFixed(2);

    let totalPagar = calcularTotalPagar(monto, interes);
    document.getElementById("spnTotalPrestamo").textContent = "USD " + totalPagar.toFixed(2);

    let cuotaMensual = calcularCuotaMensual(totalPagar, plazo);
    document.getElementById("spnCuotaMensual").textContent = "USD " + cuotaMensual.toFixed(2);

    let aprobado = aprobarCredito(capacidadPago, cuotaMensual);
    let estadoElemento = document.getElementById("spnEstadoCredito");

    if (aprobado) {
        estadoElemento.textContent = "✅ CRÉDITO APROBADO";
        estadoElemento.style.color = "#27ae60";
    } else {
        estadoElemento.textContent = "❌ CRÉDITO RECHAZADO";
        estadoElemento.style.color = "#e74c3c";
    }
}

function reiniciar() {
    limpiarErrores(); // Limpiar alertas rojas
    
    document.getElementById("txtIngresos").value     = "";
    document.getElementById("txtArriendo").value     = "";
    document.getElementById("txtAlimentacion").value = "";
    document.getElementById("txtVarios").value       = "";
    document.getElementById("txtMonto").value        = "";
    document.getElementById("txtPlazo").value        = "";
    document.getElementById("txtTasaInteres").value  = "";

    document.getElementById("spnTotalEgresos").textContent  = "—";
    document.getElementById("spnDisponible").textContent    = "—";
    document.getElementById("spnCapacidadPago").textContent = "—";
    document.getElementById("spnInteresPagar").textContent  = "—";
    document.getElementById("spnTotalPrestamo").textContent = "—";
    document.getElementById("spnCuotaMensual").textContent  = "—";
    
    var estadoElemento = document.getElementById("spnEstadoCredito");
    estadoElemento.textContent = "ANALIZANDO...";
    estadoElemento.style.color = "#8a96a8";
}

window.onload = function() {
    document.getElementById("btnCalcularCredito").onclick = calcular;
    document.getElementById("btnReiniciar").onclick = reiniciar;
};


let botonCalcular = document.getElementById("btnCalcularCredito");
botonCalcular.onclick = calcular;

let botonReiniciar = document.getElementById("btnReiniciar");
botonReiniciar.onclick = reiniciar;