/*
    OBJETOS : Colecciones de datos, que permiten almacenar datos y funcionalidades en una sola variable
    - Los objetos en JavaScript son estructuras de datos que permiten almacenar múltiples valores en una sola entidad.
    - Un objeto se compone de pares clave-valor, donde cada clave es una cadena (string) que identifica un valor asociado.
    - Los valores pueden ser de cualquier tipo de dato, incluyendo otros objetos, funciones, arrays, etc.
    - Los objetos son útiles para representar entidades del mundo real y organizar datos relacionados de manera estructurada.
*/

// persona  -  ejemplo de objeto

let personaDeArgentina = {
    nombre: "Selenium", //llave(propiedad): valor
    edad: 21,
    nacionalidad: "Argentina",
    esProgramadora: true,
};

console.log(personaDeArgentina);

// Acceder a las propiedades del objeto
console.log(personaDeArgentina.nombre); // Acceder a la propiedad 'nombre'
console.log(personaDeArgentina["edad"]); // Acceder a la propiedad 'edad' usando notacion de corchetes

// Modificar una propiedad del objeto sabiendo el nombre de la propiedad
personaDeArgentina.edad = 22;
console.log(personaDeArgentina.edad); // Ahora la edad es 22

// eliminar una propiedad del objeto
delete personaDeArgentina.nacionalidad;
console.log(personaDeArgentina);