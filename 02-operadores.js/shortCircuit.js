/*
    CIRCUITO CORTO es una tecnica en la que los operadores logicos
    detienen la evaluacion de una expresion tan pronto como se determina
    el resultado final. Esto puede mejorar la eficiencia del codigo
    y evitar errores innecesarios.
*/

let nombre ="Selene" ;
let username = nombre && "anonimo"; // si nombre es verdadero, username toma su valor; si no, toma "anonimo"
console.log(username); // muestra "Selene"


function fn2() {
    console.log("fn2 se ejecuto");
    return true;
}   
function fn1() {
    console.log("fn1 se ejecuto");
    return false;
}       

let resultado = fn1() && fn2(); // fn2 no se ejecuta porque fn1 devuelve false
console.log(resultado); // muestra false


/*
    OPERADORES BITWISE : Son operadores que trabajan a nivel de bits en los numeros enteros.
    - & (AND): Realiza una operacion AND a nivel de bits.
    - | (OR): Realiza una operacion OR a nivel de bits. 
*/
let a = 5;  // en binario: 0101
let b = 3;  // en binario: 0011 
let andResult = a & b; // resultado en binario: 0001 (1 en decimal)
let orResult = a | b;  // resultado en binario: 0111 (7 en decimal)
console.log(andResult); // muestra 1
console.log(orResult);  // muestra 7


/*ESTRUCTURAR EL CODIGO: ORDEN DE OPERACIONES
    - Parentesis ()
    - Exponentes **
    - Multiplicacion * y Division /
    - Suma + y Resta -

*/ 

let resultadoFinal = (2 + 3) * 4; // primero se suma 2 + 3, luego se multiplica por 4
console.log(resultadoFinal); // muestra 20


/* OPERADOR TERNARIO : Es una forma concisa de escribir una condicion if-else.
    - Sintaxis: condicion ? valorSiVerdadero : valorSiFalso
*/

let edad = 21;
let esAdulto = edad >= 18 ? "Si, es adulto" : "No, es menor de edad";
console.log(esAdulto); // muestra "Si, es adulto"