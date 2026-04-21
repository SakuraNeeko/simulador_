function calcular() {
    // 1. Leer los valores
    let ingresosStr = document.getElementById("txtIngresos").value;
    let egresosStr = document.getElementById("txtEgresos").value;
    
    // Convertir a float
    let ingresos = parseFloat(ingresosStr);
    let egresos = parseFloat(egresosStr);
    
    // Calcular disponible
    let disponible = calcularDisponible(ingresos, egresos);
    
    // Mostrar si disponible
    document.getElementById("spnDisponible").innerText = disponible;
    
    // Calcular la capacidad de pago
    let capacidad = calcularCapacidadPago(disponible);
    
    // Mostrar la capacidad
    document.getElementById("spnCapacidadPago").innerText = capacidad;

    // leer datos credito

    let montoStr = document.getElementById("txtMonto").value;
    let plazoStr = document.getElementById("txtPlazo").value;
    let tasaStr = document.getElementById("txtTasaInteres").value;
    
    let monto = parseInt(montoStr);
    let plazo = parseInt(plazoStr);
    let tasa = parseInt(tasaStr);
    
    let interes = calcularInteresSimple(monto, tasa, plazo);
    document.getElementById("spnInteresPagar").innerText = interes;
    
    let total = calcularTotalPagar(monto, interes);
    document.getElementById("spnTotalPrestamo").innerText = total;
    
    let cuota = calcularCuotaMensual(total, plazo);
    document.getElementById("spnCuotaMensual").innerText = cuota;
}

let botonCalcular = document.getElementById("btnCalcularCredito");
botonCalcular.onclick = calcular;