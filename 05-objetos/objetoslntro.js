// datos de un usuario <- objetos
let email =  'seleneeurdiciain@gmail.com';
let name = 'Selene Urdiciain';
let direccion = {
    calle: 'Calle Falsa 123',
    ciudad: 'Springfield',
    pais: 'USA'
};
// programacion orientada a objetos <- almacenar datos relacionados en una sola variable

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

