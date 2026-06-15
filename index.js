const express = require('express');
const app = express();

//La nube asigna un puerto dinamico, por eso usamos process.env.PORT
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
	red.json({
		mensaje: "¡Hola! Mi aplicacion Node.js esta corriendo en la nube",
		fecha: new Date().toISOString()
	});
});

app.listen(PORT, () => {
	console.log('Servidor escuchando en el PUERTO $(PORT)');
});
	
