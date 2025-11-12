//Imports
var express = require('express');
var bodyParser = require('body-parser')

// Instantiate Server
var server = express();
//Configure body-parser
server.use(bodyParser.urlencoded({ extended: true }));


//Configure routes
server.get('/',(req, res) =>{
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send('<h1>Bienvenue sur mon serveur</h1>');

});

//Launch server
server.listen(8080, function() {
    console.log('Le serveur est lancé sur http://localhost:8080');
});