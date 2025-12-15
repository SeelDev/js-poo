/*
    PARAMETROS: Son los nombres que se definen en la declaracion de la funcion.
    ARGUMENTOS: Son los valores reales que se pasan a la funcion cuando se llama.
*/

// funcion con parametros

function suma ( numero1, numero2 ) { // numero1 y numero2 son parametros
    return numero1 + numero2;
}

// llamada a la funcion con argumentos
//let resultado1 = suma(5, 10); // 5 y 10 son argumentos
console.log( typeof suma(5, 10)); // muestra 15

/*expresiones: son fragmentos de codigo que producen un valor. Pueden ser tan simples como un numero o una variable, o tan complejas como una operacion matematica o una llamada a funcion.
    declaraciones: son instrucciones completas que realizan una accion. Pueden incluir expresiones, pero no producen un valor por si mismas.
    statement: es sinónimo de declaracion en ingles.
*/

// declaracion de una variable
let x = 10; // declaracion (statement) que incluye una expresion (x = 10)
const y = 20; // declaracion (statement) que incluye una expresion (y = 20)
function multiplicar(a, b) { // declaracion (statement) de una funcion
    return a * b; // declaracion (statement) que incluye una expresion (a * b)
}

