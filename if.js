// Ejercicio 1: Votación por Edad
let edad = 20;
if (edad >= 18) {
    console.log("Puedes votar en las elecciones");
} else {
    console.log("Aún no puedes votar");
}

// Ejercicio 2: Sistema de Stock Crítico
let stock = 3;
if (stock < 5) {
    console.log("Stock crítico, reabastecer urgente");
} else {
    console.log("Stock suficiente");
}

// Ejercicio 3: Numeros Par
let Numero = 14;
if (Numero % 2 === 0) {
    console.log(`El número [${18}] es par.`);
} else {
    console.log(`El número [${15}] es impar.`);
}

//Ejercicio 4: Validador de Contraseña Segura
let contrasena = "centros";
if (contrasena.length >= 8) {
    console.log("Contraseña segura");
} else {
    console.log("Contraseña débil. Debe tener al menos 8 caracteres.");
}

//Ejercicio 5: Descuento por Compra
let totalCompra = 12500;
if (totalCompra > 10000) {
    console.log("¡Felicidades! Obtienes un 10% de descuento");
} else {
    console.log("El total de tu compra no aplica para el descuento.");
}