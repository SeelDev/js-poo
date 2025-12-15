/*
    FUNCIONES :  Son bloques de codigo reutilizables que se pueden llamar en cualquier momento del programa.
    - Permiten organizar el codigo en secciones logicas y reutilizables.
    - Pueden recibir parametros de entrada y devolver valores de salida.
    - Facilitan el mantenimiento y la legibilidad del codigo.
*/

// declaracion de una funcion


function saludar() {
    console.log("Hola!");
}

// llamada a la funcion
saludar(); // muestra "Hola!"

// funcion suma

function sumar() {
    return 2 + 2; 
}

//let resultado = sumar(); // llamar a la funcion y almacenar el resultado
console.log(sumar()); // muestra 4

