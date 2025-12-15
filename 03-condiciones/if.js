/*
    CONDICION IF : Estructura de control que permite ejecutar un bloque de código si una condición es verdadera.
    - La estructura if evalúa una expresión booleana (verdadero o falso).
    - Si la expresión es verdadera (true), se ejecuta el bloque de código dentro del if.
    - Si la expresión es falsa (false), el bloque de código dentro del if se omite.
    - Se puede complementar con else para ejecutar un bloque de código alternativo cuando la condición es falsa.
    - También se pueden usar else if para evaluar múltiples condiciones secuencialmente.
*/

//solo cuando se cumple la condicion

let edad = 18;

if (edad >= 18) { // si la condicion es verdadera
    console.log("Eres mayor de edad"); // se ejecuta este bloque de codigo
}

//cuando no se cumple la condicion

let hora = 18;
if (hora >= 12) { // si la condicion es verdadera
    console.log("Es mediodia o mas tarde");
} else { // si la condicion es falsa
    console.log("Es antes del mediodia"); // se ejecuta este bloque de codigo
}

//cuando hay multiples condiciones

let nota = 85;
if (nota >= 90) {
    console.log("Excelente");
} else if (nota >= 80) {
    console.log("Muy bien");
} else if (nota >= 70) {
    console.log("Bien");
} else {
    console.log("Reprobaste el curso");
}


/* WHILE: mientras la condicion sea verdadera, se ejecuta el bloque de codigo
    - La estructura while evalúa una expresión booleana antes de cada iteración.
    - Si la expresión es verdadera (true), se ejecuta el bloque de código dentro del while.
 */


let contador = 0;
while (contador < 10) { // mientras la condicion sea verdadera
    if( esPar(contador)) { // si el contador es par
        console.log("El numero " + contador + " es par");
    }
    contador++; // incrementar el contador para evitar un bucle infinito
}

console.log("Fin del bucle while");

function esPar(numero) {   
    return numero % 2 === 0;
}

/* DO WHILE: ejecuta el bloque de codigo al menos una vez, y luego repite mientras la condicion sea verdadera
    - La estructura do...while ejecuta el bloque de código una vez antes de evaluar la expresión booleana.
    - Después de la primera ejecución, si la expresión es verdadera (true), se repite la ejecución del bloque de código.
*/
let contadorDoWhile = 0;
do {
    console.log("El numero " + contadorDoWhile + " es impar");
    contadorDoWhile++; // incrementar el contador para evitar un bucle infinito
} while (contadorDoWhile < 3);

console.log("Fin del bucle do...while");

/*
    FOR: estructura de control que permite repetir un bloque de codigo un numero determinado de veces
    - La estructura for consta de tres partes: inicializacion, condicion y actualizacion.
    - La inicializacion se ejecuta una vez al comienzo del bucle.
    - La condicion se evalua antes de cada iteracion; si es verdadera, se ejecuta el bloque de codigo.
    - La actualizacion se ejecuta al final de cada iteracion.
*/
/* sintaxis:
for (inicializacion, condicion; actualizacion) {
    // bloque de codigo a ejecutar
}*/

for (let indice = 0; indice < 5; indice++) { // inicializacion: let i = 0; condicion: i < 5; actualizacion: i++++
    console.log("Iteracion numero: " + indice);
}

/* FOR - OF: estructura de control que permite iterar sobre los elementos de una coleccion (arreglo, cadena de texto, etc.)
    - La estructura for...of recorre cada elemento de una coleccion, asignandolo a una variable temporal en cada iteracion.
    - Es especialmente util para arreglos y cadenas de texto.
*/ 


// ejemplo con un arreglo
let perros = ["Firulais", "Max", "Luna"];
for ( let perro of perros) {
    console.log(perro);
}

// con el while

let indice = 0;
while (indice < perros.length) {
    console.log(perros[indice]);
    indice++;
}

/*
    FOR IN: estructura de control que permite iterar sobre las propiedades de un objeto
    - La estructura for...in recorre cada propiedad enumerable de un objeto, asignandola a una variable temporal en cada iteracion.
    - Es especialmente util para objetos.

*/

let usuario = {
    nombre: "Selenium",
    edad: 21,
    pais: "Argentina"
};

for ( let prop in usuario) {
    console.log(prop + ": " + usuario[prop]);
}


/*
    Break : Es una instruccion que permite salir de un bucle o una estructura switch antes de que haya terminado su ejecucion.
    - Cuando se encuentra una instruccion break dentro de un bucle (for, while, do...while), la ejecucion del bucle se detiene inmediatamente y el control del programa se transfiere a la primera instruccion despues del bucle.
    - En una estructura switch, break se utiliza para salir del bloque switch despues de que se ha ejecutado un caso especifico, evitando que se ejecuten los casos siguientes.     
    Continuos: Es una instruccion que permite saltar a la siguiente iteracion de un bucle, omitiendo el resto del codigo en la iteracion actual.
    - Cuando se encuentra una instruccion continue dentro de un bucle (for, while, do...while), la ejecucion del bucle salta inmediatamente a la siguiente iteracion, evaluando nuevamente la condicion del bucle.
*/

let ind = 0
while (ind < 6) {
    ind++;
    if (ind === 2)  {
        continue; // saltar a la siguiente iteracion cuando indice es 2
    }
    if(ind === 4) {
        break; // salir del bucle cuando indice es 4
    }
    console.log("indice: " + ind);
}


let indbreak = 0
while (indbreak < 6) {
    indbreak++;
    if (indbreak === 2)  {
        break; // salir del bucle cuando indice es 2
    }
    console.log("indice: " + indbreak);
}


/*
    SWITCH: Estructura de control que permite ejecutar diferentes bloques de codigo segun el valor de una expresion 
    - La estructura switch evalua una expresion y compara su valor con diferentes casos (case).
    - Si el valor de la expresion coincide con un caso, se ejecuta el bloque de codigo asociado a ese caso.
    - Si ningun caso coincide, se puede usar un caso por defecto (default) para ejecutar un bloque de codigo predeterminado.
*/

let accion = "eliminar";

switch (accion) {
    case "listar":
        console.log("Listando elementos...");
        break;
    case "crear":
        console.log("Creando elemento...");
        break;
    case "eliminar":
        console.log("Eliminando elemento...");
        break;
    default:
        console.log("Accion no reconocida");
        break;
}