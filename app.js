// ==========================
// funcion matematica
//===========================
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => b === 0 ? "error: no dividir entre cero" : a / b;

//===================================
//funcion principal
//======================
function iniciarCalculadora() {
    // PASO 2: Pedir la operación y los números al usuario
    let operacion = prompt("¿Qué operación deseas realizar? (+, -, *, / o sumar, restar, multiplicar, dividir)").toLowerCase().trim();
    let num1 = Number(prompt("Ingresa el primer número:"));
    let num2 = Number(prompt("Ingresa el segundo número:"));

    let resultado; // Declaramos la variable antes de usarla en los if

    // PASO 3: Ejecutar la función elegida y mostrar el resultado
    if (operacion === "+" || operacion === "sumar") {
        resultado = sumar(num1, num2);
    } else if (operacion === "-" || operacion === "restar") {
        resultado = restar(num1, num2);
    } else if (operacion === "*" || operacion === "multiplicar") {
        resultado = multiplicar(num1, num2);
    } else if (operacion === "/" || operacion === "dividir") {
        resultado = dividir(num1, num2);
    } else {
        alert("Opción no válida. Por favor elige entre +, -, *, / o su nombre.");
        return; // Detiene la ejecución si la operación no existe
    }

    // Mostrar el resultado final
    alert(`El resultado es: ${resultado}`);
    console.log(`Operación: ${num1} ${operacion} ${num2} = ${resultado}`);
}

// Llamamos a la función principal para iniciar la calculadora
iniciarCalculadora();