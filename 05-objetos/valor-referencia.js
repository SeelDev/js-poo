/*
    Referencia es cuando una variable no contiene el valor directamente, sino una referencia a la ubicacion en memoria donde se almacena el valor.
    Valor es cuando una variable contiene el valor directamente en la memoria stack.
 */

let a = 1;
let b = a; // b obtiene una copia del valor de a
b++; 
console.log(a, b);

let c = {};
let d = c; // d obtiene una referencia al mismo objeto que c

b.prop = 1;
console.log(c, d);

let e = 1;

function suma(n){
    n++;
}

suma(e);
console.log(e);

let f = { prop: 1};

function agregarPropiedad(obj){
    obj.prop++;
}   
agregarPropiedad(f);
console.log(f);



/**
 LISTAR PROPIEDADES DE UN OBJETO

 */

 const puntito = {
    x: 10,
    y: 20,
    dibujar() {
        console.log('Dibujar en las coordenadas (' + this.x + ', ' + this.y + ')');
    }   
 }
//delete puntito.dibujar;
if('dibujar' in puntito ){
    puntito.dibujar(); // metodo
}


console.log(Object.keys(puntito)); // ['x', 'y'] 

// recorrer las propiedades del objeto
for (let key of Object.keys(puntito)){ // recorrer las llaves del objeto
    console.log(key, puntito[key]); //array de llaves y valores
}

//acceder a una propiedad usando su valor sin conocerla 
for (let entry of Object.entries(puntito)){ // recorrer las entradas del objeto
    console.log(entry); // array de [llave, valor]
}

// otra forma de recorrer las propiedades del objeto
for (let llave in puntito){ // recorrer las llaves del objeto
    console.log(llave, puntito[llave]); // llave y valor
}

/* 
    Metodos de clases de objetos:
    - Object.keys(obj) : devuelve un array con las llaves del objeto
    - Object.values(obj) : devuelve un array con los valores del objeto
    - Object.entries(obj) : devuelve un array con las entradas del objeto [llave, valor]
*/