// extender objetos y funciones 
function Punto(x, y) {
    this.x = x;
    this.y = y;

    this.dibujar = function() {
        console.log('Dibujar en las coordenadas (' + this.x + ', ' + this.y + ')');
    }
}
// bueno eso no se usa mas, pero existe la forma de crear funciones constructoras usando la palabra reservada Function
const Point = new Function('x', 'y', `
    this.x = x;
    this.y = y; 
    this.dibujar = function() {
        console.log('Dibujar en las coordenadas (' + this.x + ', ' + this.y + ')');
    }
`);
const p= new Point(10, 20);
console.log(p);

let punto= {z: 7};  

Punto.call(punto, 1, 2); // llama a la funcion Punto con un objeto vacio como contexto y 1, 2 como argumentos
console.log(punto); // { z: 7, x: 1, y: 2, dibujar: [Function (anonymous)] }p.dibujar(); // Dibujar en las coordenadas (10, 20)


Punto.apply(punto, [3, 4]); // llama a la funcion Punto con un objeto vacio como contexto y [3, 4] como argumentos
console.log(punto); // { z: 7, x: 3, y: 4, dibujar: [Function (anonymous)] }p.dibujar(); // Dibujar en las coordenadas (10, 20)