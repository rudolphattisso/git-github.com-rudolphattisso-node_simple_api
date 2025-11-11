//Imports
var express = require('express');

// Instantiate Server
var server = express();


//Configure routes
server.get('/',(req, res) =>{
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send('<h1>Bienvenue sur mon serveur</h1>');

});

//Launch server
server.listen(8080, function() {
    console.log('Le serveur est lancé sur http://localhost:8080');
});