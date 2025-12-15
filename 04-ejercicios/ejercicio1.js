function cualEsMayor(a, b) {
    return a > b ? a : b;

   if (a > b) {
       return a;
   }
    else {
         return b;
} }


let mayor = cualEsMayor(10, 5);

console.log( mayor);




function nombreResolucion (ancho, alto) {
    if (ancho >= 7680 && alto >= 4320) {
        return "8k";
    }
    else if (ancho >= 3840 && alto >= 2160) {
        return "4k";
    } 
    else if (ancho >= 2560 && alto >= 1440) {
        return "WQHD";
    }
    else if (ancho >= 1920 && alto >= 1080) {
        return "FHD";
    }
    else if (ancho >= 1280 && alto >= 720) {
        return "HD";
    }

}

let nombre = nombreResolucion (1366, 768);
console.log (nombre);


function getbyIdx(array, index) {
    if (index < 0 || index <= array.length) {
        return array[index];
    }
}

let resultado = getbyIdx ([1,2], 1)

console.log (resultado);

let numeros = 0

while (numeros <= 10) {
    if (numeros % 2 !== 0) {
        console.log( "impar " + numeros);
    }  
    numeros++;
}

let array = [2,5,7,15, -5, -100, 55 ];

function getMenorMayor(arr) {
    let menor = arr[0]; // inicializar menor con el primer elemento del arreglo
    let mayor = arr[0];  // inicializar mayor con el primer elemento del arreglo
    for (numero of arr) {
        menor = menor < numero ? menor : numero;
        mayor = mayor > numero ? mayor : numero;    
        
    }
    return [menor, mayor];
}

let resultadoMenorMayor = getMenorMayor(array);
console.log (resultadoMenorMayor);

let array2= [2,5,7,15, -5, -100, 55 ];

function cuantosPositivos(arr){
    let contador = 0;
    for (numero of arr) {
        if (numero > 0) {
            contador++;
        }
    }
    return contador;
}

let resultadoPositivos = cuantosPositivos(array2);
console.log (resultadoPositivos);

function precioCompleto(precio, impuesto) {
    return precio + (precio * impuesto);
}


let total = precioCompleto (19.90, 0.15);
console.log (total);


let arrayIdName =[ {
    id: 1,
    name: 'Nicolas',
}, {
    id: 2,
    name: 'Felipe',
}, {
    id: 3,
    name: 'Sofia',
} ];

let pares = [ //array de arrays
    [1, {id: 1, name: 'Nicolas'}],
    [2, {id: 2, name: 'Felipe'}],
    [3, {id: 3, name: 'Sofia'}],
];

function toPairs(arr) {
    let resultado = [];
    for (idx in arr) {
        let elemento =  arr[idx];
        resultado[idx] = [elemento.id, {name: elemento.name}];
    }
    return resultado;
}   
let resultadoPairs = toPairs(arrayIdName);
console.log (resultadoPairs);


let pairs = [ //array de arrays
    [1, {name: 'Nicolas'}],
    [2, { name: 'Felipe'}],
    [3, { name: 'Sofia'}],
];

let arrayIdName1 =[ {
    id: 1,
    name: 'Nicolas',
}, {
    id: 2,
    name: 'Felipe',
}, {
    id: 3,
    name: 'Sofia',
} ];


function toCollection(arr) {
    let resultado = []; 
    for (idx in arr) { // recorrer cada indice del arreglo
        let elemento = arr[idx];
        resultado[idx] = {id: elemento[0], name: elemento[1].name};
    }
    return resultado;
}
let resultadoCollection = toCollection(pairs);
console.log (resultadoCollection);



let longitud =  7

function crearArray(n) {
    let listaDeNumerosDel0Al7 = [];
    for (let indice = 0; indice < n; indice++) { // desde 0 hasta longitud -1
        listaDeNumerosDel0Al7[indice] = indice + 1;
    }
    return listaDeNumerosDel0Al7;
}   
let resultadoArray = crearArray(longitud);
console.log(resultadoArray);