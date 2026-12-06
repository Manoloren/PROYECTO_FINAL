// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';

// Array con los estudiantes de la clase de Desarrollo de Interfaces
const usuarios = [
    {
        id: 1,
        nombre: 'Adrián',
        apellidos: 'Rodríguez Machado',
        urlImagen: 'https://randomuser.me/api/portraits/men/1.jpg',
        fechaNacimiento: '2003-12-09'
    },
    {
        id: 2,
        nombre: 'Daniel',
        apellidos: 'Sanchez Bartolome',
        urlImagen: 'https://randomuser.me/api/portraits/men/2.jpg',
        fechaNacimiento: '1993-04-30'
    },
    {
        id: 3,
        nombre: 'Manuel',
        apellidos: 'Loren Ferrer',
        urlImagen: 'https://randomuser.me/api/portraits/men/3.jpg',
        fechaNacimiento: '2006-10-17'
    },
    {
        id: 4,
        nombre: 'Adrian',
        apellidos: 'Pueyo Bernardini',
        urlImagen: 'https://randomuser.me/api/portraits/men/4.jpg',
        fechaNacimiento: '1999-11-10'
    },
    {
        id: 5,
        nombre: 'Hector',
        apellidos: 'Reyes Medina',
        urlImagen: 'https://randomuser.me/api/portraits/men/5.jpg',
        fechaNacimiento: '2004-08-21'
    },
    {
        id: 6,
        nombre: 'Laura',
        apellidos: 'Royo Latorre',
        urlImagen: 'https://randomuser.me/api/portraits/women/1.jpg',
        fechaNacimiento: '1997-07-09'
    },
    {
        id: 7,
        nombre: 'Artem',
        apellidos: 'Zimin Litvak',
        urlImagen: 'https://randomuser.me/api/portraits/men/6.jpg',
        fechaNacimiento: '2007-10-27'
    },
    {
        id: 8,
        nombre: 'Ana',
        apellidos: 'Picazo Seral',
        urlImagen: 'https://randomuser.me/api/portraits/women/2.jpg',
        fechaNacimiento: '1998-01-04'
    },
    {
        id: 9,
        nombre: 'Adrián',
        apellidos: 'Celestrín Corrales',
        urlImagen: 'https://randomuser.me/api/portraits/men/7.jpg',
        fechaNacimiento: '2002-10-19'
    },
    {
        id: 10,
        nombre: 'Marcos',
        apellidos: 'Villagómez Escaño',
        urlImagen: 'https://randomuser.me/api/portraits/men/8.jpg',
        fechaNacimiento: '2002-06-21'
    }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
    // Permite las peticiones desde el frontend en el puerto 5173
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    if (req.method === 'GET' && req.url === '/api/usuarios') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(usuarios));
    } else {
        res.writeHead(404);
        res.end('No encontrado');
    }
});

// El servidor escucha en el puerto 3000
server.listen(3000, () => {
    console.log('Servidor API muy sencillo en http://localhost:3000');
});