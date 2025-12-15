class Material{
    /* proposito: modelar una clase "Material" con sus propiedades
     titulo, autor y ISBN */
    constructor(titulo, autor, ISBN){
        this.titulo = titulo
        this.autor = autor
        this.ISBN = ISBN
        
    };
    leerLibro(){
        console.log(`estoy leyendo el libro ${this.titulo} del autor ${this.autor}` );
    }
    regalarLibroA_(destinatario){
        console.log(`Le regalo el libro ${this.titulo} a ${destinatario}`);
    }
    /*
    esLibroPrestadoA_(lectorDeLibro){
        
        if (this.titulo == "Seven Days" && lectorDeLibro === ${this.titulo} ) {
            console.log(`El libro ${this.titulo} fue prestado a ${lectorDeLibro}`)
        }
        else {
            console.log(`El libro ${this.titulo} se perdio`)
        }
    }
    */
};
//creacion del objeto "Material"
const viajeChigiro = new Material("Viaje de Chigiro", "Selene", 3, "francisco");
const sevenDays = new Material ("Seven Days", "Francisco", 23, "Juana");

//creacion de consultas
viajeChigiro.regalarLibroA_("mi novio lindo"); // <- sería un parametro de ${destinatario}
viajeChigiro.regalarLibroA_("mi amiguita del alma"); // <- sería un parametro de ${destinatario}
// sevenDays.esLibroPrestadoA_("Juana");

// APLICANDO HERENCIAS

// una neva clase tooma prestadas (heredadas) propiedades y
//  metodos de una clase existente 

class Libro extends Material {
    constructor(titulo, autor, ISBN, numPaginas){
        super(titulo, autor, ISBN);
        this.numPaginas = numPaginas;
        this.estaPrestado = true;
    }
    prestar(){
        if(!this.estaPrestado){
            this.estaPrestado = true;
            console.log(`El libro ${this.titulo} ha sido prestado`);
            return true;
        }
        else {
            console.log(`El libro ${this.titulo} no ha sido prestado`);
            return false;
        }
    }

    cantidadDePaginasDelLibro(){
        console.log(`El libro ${this.titulo} tiene ${this.numPaginas} páginas`);
    }
}

const after = new Libro ("After", "Alexa", 45, 100);


after.cantidadDePaginasDelLibro();
after.prestar();



class Revista extends Material {
    
    constructor(titulo, autor, ISBN, numEdicion){
        super(titulo, autor, ISBN);
        this.numEdicion = numEdicion;
    }

    archivar(){
        console.log(`El libro ${this.titulo} con edicion ${this.numEdicion} ha sido archivado`);
    }
}

const gente = new Revista("Gente", "Lozano", 23, 843);

gente.archivar();


let libro1 = new Libro("Yo y ella", "Selene", "483", 1000);
let revista1= new Revista("caras", "Solis", "843", 36);

class Biblioteca {
    constructor(){
        this.coleccion = [];
    }

    agregarMaterial(material){
        this.coleccion.push(material) // agrego el **material** en this.coleccion con : push
                                      // dondeGuardo.meto(loqueguardo) 
        console.log(`Hice mi primera biblioteca! agregue ${material.titulo} a la biblio`)
    }
}

// pruebas
const miBiblio = new Biblioteca();

miBiblio.agregarMaterial(after);
miBiblio.agregarMaterial(libro1);
miBiblio.agregarMaterial(gente);
miBiblio.agregarMaterial(revista1);

console.log(miBiblio.coleccion);


// tienda online

class Producto{
    constructor(id, nombre, precio){
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }

    obtenerDetalle(){
        console.log(`Producto: ${this.nombre}, id: ${this.id}, precio: ${this.precio} `)
    }
}

const banana = new Producto(23, "Banana", 300);
const naranja = new Producto(66, "Naranja", 34);

banana.obtenerDetalle();


// ENCAPSULAMIENTO
// proteccion y control <- ocultar daros delicados de on objeto 
// para que nadie los pueda modificar desde afuera
// ejemplo
/*
class CuentaDePrueba{
    constructor(saldoInicial) {
        this.saldo = saldoInicial;
    }
}

const miCuenta = new CuentaDePrueba(1000);

// CUALQUIERA puede hacer esto desde afuera:
miCuenta.saldo = -5000000; // ¡Peligro! Alguien rompió la cuenta con un saldo negativo.
miCuenta.saldo = "Hola";   // ¡Error! El saldo no puede ser texto.
*/
// Propiedades privadas -> #

class Carrito {
    #items; //esta bien q no se lea, es una propiedad privada
    constructor(item){
        this.#items = [];
    }
    agregarProducto(producto, cantidad = 3){
        
        for (let indice = 0; indice < cantidad; indice++){
            this.#items.push(producto)
        }
        console.log("--- Estado actual del Carrito ---");
        // console.log(`Mi carrito con ${this.#items}`)
    }

    eliminarProducto(id){
        this.#items = this.#items.filter(item => item.id !== id)
        console.log(`Producto con id ${id} eliminado (si existía).`)
    }

    calcularTotal(){

        let total = 0
        for (const producto of this.#items){ //recorrido sobre la lista de items

           total += producto.precio;
        }
        console.log(`El total a pagar es: $${total}`);
        return total;

    }

    verCarrito(){
        return this.#items;
    }
}

const miCarrito = new Carrito();
// const jabon = new Carrito("Jabon");

miCarrito.agregarProducto({id: 23, nombre: "Banana", precio: 50});
miCarrito.agregarProducto({id: 44, nombre: "Naranja", precio: 30});
miCarrito.agregarProducto({id: 56, nombre: "Papa", precio: 30});

console.log(miCarrito.verCarrito());


// miCarrito.eliminarProducto(23);
// console.log(miCarrito.verCarrito());

miCarrito.calcularTotal();
// console.log(miCarrito.calcularTotal());



// cuentas bancarias


class Cuenta{
    #saldo;

    constructor(saldoEnCuenta = 100){
        if(saldoEnCuenta < 0 ){
            console.log("No se puede iniciar con saldo negativo, ajustando a 0.");
            this.#saldo = 0;
        }
        else {
            this.#saldo = saldoEnCuenta; 
        }
    }

    depositar(monto){
        if( monto > 0){
            this.#saldo += monto;
            console.log(`Saldo actualizado = $${this.#saldo}`);
        return this.#saldo;
        }
        
        else {
            console.log(`El monto no puede ser un numero negativo`)
            return null;
        }
    }
    
    retirar(monto){
        if (monto > 0 && monto<= this.#saldo){
            console.log(`Dinero antes de retirar $${this.#saldo} `)
           
            this.#saldo -= monto
            console.log(`Monto retirado = ${monto}`);
            return this.#saldo;
        }
        else{
            console.log(`El monto no puede ser mayor a la cantidad en la cuenta`)
        }
    }
    verSaldo(){ // consultarSaldo()
        return this.#saldo;
    }
}


const miCuenta = new Cuenta();
// miCuenta.depositar(34);
// console.log("Resultado operación: " + miCuenta.depositar(34)); 

miCuenta.retirar(34);
console.log("Mi saldo final es: " + miCuenta.verSaldo());
// console.log("Resultado operación: " + miCuenta.retirar(34)); 
// console.log(miCuenta.verSaldo());


//Polimorfismo <- la capacidad de diferentes objetos q tiene 
// para responder al mismo metodo
// Sobreescritura (override) <- herencia, cambia el funcionamiento


class cuentaAhorro extends Cuenta{

    retirar(monto){
        const comision = 10;
        const totalAsacar = monto + comision;

        if (totalAsacar <= this.saldo){
            console.log(`Dinero antes de retirar $${this.saldo} `)
           
            this.saldo -= totalAsacar;
            console.log(`Monto retirado = ${monto}`);
        }
        else{
            console.log(`El monto no puede ser mayor a la cantidad en la cuenta`)
        }

      
    }
}

const cuentaNormal = new Cuenta(1000);
const cuentaCara   = new cuentaAhorro(1000);

console.log("--- CUENTA NORMAL ---");
cuentaNormal.retirar(100); 
// Resultado: Quedan $900. (Comportamiento base)

console.log("\n--- CUENTA CON COSTO (Polimorfismo) ---");
cuentaCara.retirar(100); 
// Resultado: Quedan $890. (Comportamiento modificado)


// RECURSOS HUMANOS

class Empleado {
    constructor(nombre, salarioBase,antiguedad){
        this.nombre = nombre;
        this.salarioBase = salarioBase;
        this.antiguedad  = antiguedad;
    }

    calcularSalarioNeto(){
        return this.salarioBase;
    }
}


const selene = new Empleado("Selene", 800000, 10);

selene.calcularSalarioNeto();


class Manager extends Empleado{
    constructor(nombre, salarioBase,antiguedad, bonoAnual){
    super(nombre, salarioBase,antiguedad);
    this.bonoAnual = bonoAnual;
    }

    calcularSalarioNeto(){
        return this.salarioBase + this.bonoAnual;
    }
}

const fran = new Manager("Fran", 6000, 1, 328923);

fran.calcularSalarioNeto();

class Desarrollador extends Empleado{
    constructor(nombre, salarioBase,antiguedad, lenguajePrincipal){
        super(nombre, salarioBase,antiguedad);
        this.lenguajePrincipal = lenguajePrincipal;
    }

}

/*Esta función es el ejemplo perfecto de polimorfismo,
 porque no le importa si el objeto es un Empleado o 
 un Manager. Solo sabe que si le da la orden 
 calcularSalarioNeto(), la orden será ejecutada. */


function procesarNomina(nomina){ //nomina lista de empleados
    let listaDeEmpleados =  [];

    for( const empleado of nomina ){ //recorre la lista "nomina" <- const listaDeEmpleados
        const salarioFinal = empleado.calcularSalarioNeto();
        console.log(`Salario del empleado ${empleado.nombre} es de : $${salarioFinal}`);

    }
}


const listaDeEmpleados = [selene, fran];

procesarNomina(listaDeEmpleados);





