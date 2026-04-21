function calcular() {
    // Leer ingresos
    let ingresosStr = document.getElementById("txtIngresos").value;
    let ingresos = parseFloat(ingresosStr);
    if (isNaN(ingresos)) ingresos = 0;
    
    // Leer varios egresos y sumarlos
    let arriendoStr = document.getElementById("txtArriendo").value;
    let aliStr = document.getElementById("txtAlimentacion").value;
    let varStr = document.getElementById("txtVarios").value;
    
    let arriendo = parseFloat(arriendoStr);
    let alimentacion = parseFloat(aliStr);
    let varios = parseFloat(varStr);
    
    if (isNaN(arriendo)) arriendo = 0;
    if (isNaN(alimentacion)) alimentacion = 0;
    if (isNaN(varios)) varios = 0;
    
    let egresos = arriendo + alimentacion + varios;
    document.getElementById("spnTotalEgresos").innerText = egresos.toFixed(2);
    
    let disponible = calcularDisponible(ingresos, egresos);
    document.getElementById("spnDisponible").innerText = disponible.toFixed(2);
    
    let capacidad = calcularCapacidadPago(disponible);
    document.getElementById("spnCapacidadPago").innerText = capacidad.toFixed(2);
    
    let montoStr = document.getElementById("txtMonto").value;
    let plazoStr = document.getElementById("txtPlazo").value;
    let tasaStr = document.getElementById("txtTasaInteres").value;
    
    let monto = parseFloat(montoStr);
    let plazo = parseInt(plazoStr);
    let tasa = parseFloat(tasaStr);
    
    if (isNaN(monto)) monto = 0;
    if (isNaN(plazo)) plazo = 0;
    if (isNaN(tasa)) tasa = 0;
    
    let interes = calcularInteresSimple(monto, tasa, plazo);
    document.getElementById("spnInteresPagar").innerText = interes.toFixed(2);
    
    let total = calcularTotalPagar(monto, interes);
    document.getElementById("spnTotalPrestamo").innerText = total.toFixed(2);
    
    let cuota = calcularCuotaMensual(total, plazo);
    document.getElementById("spnCuotaMensual").innerText = cuota.toFixed(2);
    
    let estaAprobado = aprobarCredito(capacidad, cuota);
    let spanEstado = document.getElementById("spnEstadoCredito");
    
    if (estaAprobado == true) {
        spanEstado.innerText = "CRÉDITO APROBADO";
        spanEstado.style.backgroundColor = "#2ecc71";
        spanEstado.style.color = "white";
    } else {
        spanEstado.innerText = "CRÉDITO RECHAZADO";
        spanEstado.style.backgroundColor = "#e74c3c";
        spanEstado.style.color = "white";
    }
}

function reiniciar() {
    document.getElementById("txtIngresos").value = "";
    document.getElementById("txtArriendo").value = "";
    document.getElementById("txtAlimentacion").value = "";
    document.getElementById("txtVarios").value = "";
    document.getElementById("txtMonto").value = "";
    document.getElementById("txtPlazo").value = "";
    document.getElementById("txtTasaInteres").value = "";
    
    document.getElementById("spnTotalEgresos").innerText = "0.00";
    document.getElementById("spnDisponible").innerText = "0.00";
    document.getElementById("spnCapacidadPago").innerText = "0.00";
    document.getElementById("spnInteresPagar").innerText = "0.00";
    document.getElementById("spnTotalPrestamo").innerText = "0.00";
    document.getElementById("spnCuotaMensual").innerText = "0.00";
    
    let spanEstado = document.getElementById("spnEstadoCredito");
    spanEstado.innerText = "ANALIZANDO...";
    spanEstado.style.backgroundColor = "transparent";
    spanEstado.style.color = "#333";
}

let botonCalcular = document.getElementById("btnCalcularCredito");
botonCalcular.onclick = calcular;

let botonReiniciar = document.getElementById("btnReiniciar");
botonReiniciar.onclick = reiniciar;