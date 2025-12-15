
let user = {
    email: 'seleneeurdiciain@gmail.com',
    name: 'Selene Urdiciain',
    direccion: {
        calle: 'Calle Falsa 123',
        ciudad: 'Springfield',
        pais: 'USA'
    },
    activo: true,
    recuperarPassword: function() { // funcion anonima dentro de un objeto
        console.log('Se ha enviado un correo para recuperar la contraseña a ' + this.email);
    }
};  


let user1 = {
    email: 'seleurdiciain@gmail.com',
    name: 'Lola Urdiciain',
    direccion: {
        calle: 'Calle Falsa 123',
        ciudad: 'Springfield',
        pais: 'USA'
    },
    activo: true,
    recuperarPassword: function() { // funcion anonima dentro de un objeto
        console.log('Se ha enviado un correo para recuperar la contraseña a ' + this.email);
    }
};  

// funciones factory : son funciones que retornan objetos
// permiten crear multiples objetos similares sin repetir codigo
// ejemplo de funcion factory para crear usuarios
// empieza con minuscula
function crearUsuario(name, email){
    return {
        email: email,
        name: name,
        activo: true,
        recuperarPassword: function() { // funcion anonima dentro de un objeto
            console.log('Se ha enviado un correo para recuperar la contraseña a ' + this.email);
        }
    }
}
// usar la funcion factory para crear nuevos usuarios
let user2 = crearUsuario('Juan Perez', 'juanperez@gmail.com'); // crear un nuevo usuario usando la funcion factory
let user3 = crearUsuario('Maria Gomez', 'mariagomez@gmail.com'); // crear otro usuario usando la funcion factory
console.log(user2, user3);

/*
    CONSTRUCTOR DE OBJETOS : Son funciones especiales que permiten crear objetos de una misma "clase" o "tipo"
    - Se definen con la primera letra en mayuscula por convencion
    - Se utilizan con la palabra clave "new" para crear nuevas instancias del objeto
    - Dentro del constructor, se utiliza "this" para asignar propiedades y metodos al objeto creado
    - empieza con mayuscula 
*/

// { id :1 recuperarClave: function(){} }
//se llama metodos <- asignar propiedad de un objeto 
function Usuario(){
    this.id = 1;
    this.recuperarClave = function() {
        console.log('Se ha enviado un correo para recuperar la contraseña a ' + this.email);
    }
}
// new : crea una nueva instancia del objeto Usuario
// this : hace referencia a la instancia actual del objeto creado
// cuando se usa new, this se refiere al nuevo objeto creado
// cada vez que se llama a Usuario con new, se crea un nuevo objeto con sus propias propiedades y metodos
// si no tiene un return, por defecto retorna this

// se crea un objeto Usuario usando el constructor 
let usuario1 = new Usuario(); // crear una nueva instancia del objeto Usuario
console.log(usuario1);


/* 
 ATAJOS DE CONSTRUCTOR DE OBJETOS:
 - En JavaScript, existen atajos para crear objetos utilizando la sintaxis de llaves
    - Estos atajos permiten definir propiedades y metodos de manera mas concisa
    - Se pueden utilizar para crear objetos literales de manera rapida y sencilla
    - No requieren el uso de la palabra clave "new" ni de un constructor explicito
*/

let obj = {}
let obj2 = new Object(); // forma larga de crear un objeto

function Usuario2(){
    this.name= 'Selene';
}
let user5 = new Usuario2(); // forma larga de crear un objeto usando un constructor
console.log(user5);

// valueOf : metodo que devuelve el valor primitivo de un objeto
let strObj = new String("Hola Mundo"); // crea un objeto String
console.log(strObj.valueOf()); // devuelve el valor primitivo del objeto String     


//--------------------------------------------
//funciones de primera clase 



console.log(Usu.name); //nombre de la instruccion
console.log(Usu.length); // numero de parametros que recibe la funcion

const U = Usuario
let user7 = new U('Selene')
console.log(user7);

//funciones como argumentos
function Usu(nombre){
    this.nombre = nombre;
}

function of(Fn, arg){
    return(new Fn(arg)); // new Usu(arg)
}

let usuario5= of(Usu, 'Lola');
console.log(usuario5);



//------------------------------------------
//retornar sobre otras funciones

function retornarFn(){
    return function(){
        console.log('Holis');
    } 
}

let saludar = retornarFn();
saludar(); // llamar a la funcion retornada
//------------------------------------------


