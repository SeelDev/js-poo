//creacion de variables 
let numero = 10;
let texto = "Hola Mundo";
let booleano = true;
let undef = undefined;
let nulo = null;

numero = 42; // reasignacion de variable a otro numero sin necesidad de usar "let" nuevamente

// funcionalidad typeof para verificar el tipo de dato de una variable
console.log(typeof numero); // number
console.log(typeof texto); // string
console.log(typeof booleano); // boolean
console.log(typeof undef); // undefined
console.log(typeof nulo); // object (esto es un comportamiento historico de JavaScript)

//null : en realidad es un tipo de dato especial que representa la ausencia intencional de cualquier valor de objeto