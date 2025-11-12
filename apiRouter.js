// import 
const express = require('express');
const routes = require('./routes/usersController');

//router
exports.router = function() {const apiRouter = express.Router();

    //routes
apiRouter.post('/login', routes.login);
apiRouter.post('/register', routes.register);

return apiRouter;}();