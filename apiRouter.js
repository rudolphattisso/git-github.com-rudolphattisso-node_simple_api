// import 
const express = require('express');
const routes = require('./routes/usersController');
const usersController = require('./routes/usersController');

//router
exports.router = function() {
    const apiRouter = express.Router();

    //routes
apiRouter.route('users/login').post(usersController.login);
apiRouter.route('users/register').post(usersController.register);

return apiRouter;}();