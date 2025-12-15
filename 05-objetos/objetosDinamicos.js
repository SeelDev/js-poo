const user = { id:1 };
// agregar propiedades y metodos dinamicamente a un objeto
// los objetos en JavaScript son dinamicos, es decir, se pueden agregar o eliminar propiedades y metodos en tiempo de ejecucion
// esto permite crear objetos flexibles y adaptables segun las necesidades del programa


user.name = "Selene"; // agregar propiedad dinamicamente
user.guardar = function() { // agregar metodo dinamicamente
    console.log("Usuario guardado", user.name);
}

user.guardar(); // llamar al metodo guardado

//borrar propiedades y metodos dinamicamente

delete user.name; // eliminar propiedad dinamicamente
delete user.guardar; // eliminar metodo dinamicamente

console.log(user); // mostrar el objeto despues de eliminar propiedades y metodos

// const no se le cambia valor, pero si se pueden modificar sus propiedades internas


//objeto congelado 
const user1 = Object.freeze({id : 1}); // congela el objeto, no se pueden agregar, eliminar o modificar propiedades
user1.name = "Sele"; // no se puede agregar propiedad
console.log(user1); // { id: 1 }  la propiedad name no se agrego


//objeto sellado significa que no se pueden agregar o eliminar propiedades, pero si modificar las existentes

const user2 = Object.seal({id: 1}); // sella el objeto, no se pueden agregar o eliminar propiedades, pero si modificar las existentes
user2.name = "Seli"; // agregar propiedad no funciona
user2.id = 2; // modificar propiedad existente si funciona
console.log(user2); // { id: 2 }  la propiedad name no se agrego, pero id si se modifico