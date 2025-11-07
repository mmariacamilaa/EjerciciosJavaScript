// Ejercicio 1: Sistema de Calificación (Aprobado/Reprobado)
let calificacion = 4.5;
if (calificacion >= 3) {
    console.log("Calificación: Aprobado");
} else {
    console.log("Calificación: Reprobado");
}

// Ejercicio 2: Determinar Par o Impar
let numero = 17;
if (numero % 2 === 0) {
    console.log("Paridad del Número: El número es par");
} else {
    console.log("Paridad del Número: El número es impar");
}

// Ejercicio 3: Implementar un Control de Acceso (Premium)
let esPremium = true;
if (esPremium) {
    console.log("Control de Acceso: Acceso concedido");
} else {
    console.log("Control de Acceso: Acceso denegado");
}


// Ejercicio 4: Calcular Precio Final con Descuento
let precioOriginal = 100;
let tienemembresia = false;

let precioFinal;
if (tienemembresia) {
    let descuento = precioOriginal * 0.15;
    precioFinal = precioOriginal - descuento;
} else {
    precioFinal = precioOriginal;
}
console.log(`4. Precio Original: $${precioOriginal}`);
console.log(`4. Membresía Activa: ${tienemembresia ? 'Sí' : 'No'}`);
console.log(`4. Precio Final: $${precioFinal.toFixed(2)}`);

// Ejercicio 5: Verificar Permiso de Conducir
let edad_1 = 19;
let tieneLicencia = true;
if (edad_1 >= 18 && tieneLicencia) {
    console.log("Permiso de Conducir: La persona puede conducir.");
} else {
    console.log("Permiso de Conducir: La persona NO puede conducir (Falta edad o licencia).");
}