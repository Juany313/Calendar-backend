const express = require('express');
require('dotenv').config();



// Crear el seervidor de express
const app = express();

// Directorio Público
app.use( express.static('public'));

// Rutas
// app.get('/', (req, res) => {
//     res.json({
//         ok: true
//     })
// })


const PORT = process.env.PORT;
// Escuchar peticiones
app.listen( PORT, () => {
    console.log(`Servidor corriendo en el puerto ${ PORT }`);
    
})

