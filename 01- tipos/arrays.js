/* ARREGLO : Colecciones ordenadas de datos, que permiten almacenar múltiples valores en una sola variable */


let animales = ["perro", "gato", "pez", "loro"]; // creacion de un arreglo con 4 elementos

console.log(animales); // mostrar todo el arreglo en consola

// Acceder a un elemento del arreglo por su indice (comienza en 0)
console.log(animales[0]); // muestra "perro" .  [indice]
console.log(animales[2]); // muestra "pez"  

// Modificar un elemento del arreglo por su indice
animales[1] = "hamster";
console.log(animales); // mostrar el arreglo modificado

//agregar elemento con un indice especifico
animales[4] = "tortuga";
console.log(animales); // mostrar el arreglo con el nuevo elemento


// que tipo de dato es un arreglo?
console.log(typeof animales); // object  <- los arreglos son un tipo especial de objeto en JavaScript

// longitud del arreglo
console.log(animales.length); // 5 <- cantidad de elementos en el arreglo

// agregar un elemento al final del arreglo
animales.push("conejo");  
console.log(animales); // mostrar el arreglo con el nuevo elemento agregado al final

// eliminar el ultimo elemento del arreglo
animales.pop();
console.log(animales); // mostrar el arreglo despues de eliminar el ultimo elemento

// eliminar el primer elemento del arreglo
animales.shift();
console.log(animales); // mostrar el arreglo despues de eliminar el primer elemento

// agregar un elemento al inicio del arreglo
animales.unshift("iguana");
console.log(animales); // mostrar el arreglo con el nuevo elemento agregado al inicio

// encontrar el indice de un elemento en el arreglo
let indiceDelPez = animales.indexOf("pez");
console.log(indiceDelPez); // muestra el indice de "pez" en el arreglo
// si el elemento no existe, indexOf devuelve -1
