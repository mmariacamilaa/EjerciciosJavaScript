//Ejercicio 1: Conversor de Calificaciones
let calificacionNumerica = 3.8;
let calificacionLetra;
if (calificacionNumerica >= 4.0 && calificacionNumerica <= 5.0) {
    calificacionLetra = "A";
} else if (calificacionNumerica >= 3.4) {
    calificacionLetra = "B";
} else if (calificacionNumerica >= 3.0) {
    calificacionLetra = "C";
} else {
    calificacionLetra = "D";
}
console.log(`La calificación numérica ${calificacionNumerica} corresponde a la letra: ${calificacionLetra}`);

//Ejercicio 2: Sistema de Descuentos por Compra
let compratotal = 650000;
let porcentajeDescuento;

if (totalCompra > 500000) {
    porcentajeDescuento = 20;
} else if (compratotal >= 100000) {
    porcentajeDescuento = 10;
} else {
    porcentajeDescuento = 0;
}
console.log(`Total de la compra: $${compratotal}`);
console.log(`Porcentaje de descuento aplicado: ${porcentajeDescuento}%`);
let descuentoAplicado = compratotal * (porcentajeDescuento / 100);
let totalFinal = compratotal - descuentoAplicado;
console.log(`Descuento total: $${descuentoAplicado}`);
console.log(`Total a pagar: $${totalFinal}`);

//Ejercicio 3: Conversor de Tallas de Ropa
let talla = "L";

let descripcionTalla;
if (talla === "S") {
    descripcionTalla = "Talla pequeña (36-38)";
} else if (talla === "M") {
    descripcionTalla = "Talla mediana (40-42)";
} else if (talla === "L") {
    descripcionTalla = "Talla grande (44-46)";
} else if (talla === "XL") {
    descripcionTalla = "Talla extra grande (48-50)";
} else {
    descripcionTalla = "Talla no válida";
}
console.log(`Talla seleccionada: ${talla}`);
console.log(`Descripción: ${descripcionTalla}`);

//Ejercicio 4: Clasificador de Índice de Masa Corporal (IMC)
let peso = 70;
let altura = 1.75;
let imc = peso / (altura * altura);
let imcRedondeado = imc.toFixed(2);
let clasificacion;

if (imc >= 30) {
    clasificacion = "Obesidad";
} else if (imc >= 25) {
    clasificacion = "Sobrepeso";
} else if (imc >= 18.5) {
    clasificacion = "Peso normal";
} else {
    clasificacion = "Bajo peso";
}
console.log(`Tu peso es: ${peso} kg`);
console.log(`Tu altura es: ${altura} m`);
console.log(`Tu IMC es: ${imcRedondeado}`);
console.log(`Clasificación: ${clasificacion}`);