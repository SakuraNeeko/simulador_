function calcular() {
    // 1. Leer los valores
    let ingresosStr = document.getElementById("txtIngresos").value;
    let egresosStr = document.getElementById("txtEgresos").value;
    
    // Convertir a decimales (float)
    let ingresos = parseFloat(ingresosStr);
    let egresos = parseFloat(egresosStr);
    
    // 2. Calcular disponible
    let disponible = calcularDisponible(ingresos, egresos);
    
    // 3. Mostrar disponible
    document.getElementById("spnDisponible").innerText = disponible;
    
    // 4. Calcular capacidad de pago
    let capacidad = calcularCapacidadPago(disponible);
    
    // 5. Mostrar capacidad
    document.getElementById("spnCapacidadPago").innerText = capacidad;
}

let botonCalcular = document.getElementById("btnCalcularCredito");
botonCalcular.onclick = calcular;