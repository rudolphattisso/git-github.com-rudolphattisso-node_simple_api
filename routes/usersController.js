//import section
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const models = require('../models');

//routes section
module.exports = {
    login : function(req, res) {
        // Not implemented yet
        return res.status(501).json({ error: "Not implemented" });
    },

    register : function(req, res) {
         //parameters
         const email = req.body.email;
         const username = req.body.username;
         const password = req.body.password;
         const bio = req.body.bio; 

         if(!email || !username || !password) {
            return res.status(400).json({ error: "Missing required fields" });
         }

         // todo verify pseudo length, mail format, mail existence, password strength;
         models.Users.findOne({ where: { email: email } })
         .then(function(userFound) {
             if(!userFound) {
                 bcrypt.hash(password, 5, function(err, bcryptedPassword) {
                     if (err) {
                         return res.status(500).json({ error: "Error hashing password" });
                     }
                     // create user
                     models.Users.create({
                         email: email,
                         username: username, 
                         password: bcryptedPassword,
                         bio: bio,
                         create_time: Date.now(),
                         isAdmin: 0
                     })
                    
                     .then(function(newUser) {
                         return res.status(201).json({ userId: newUser.id });
                     })
                     .catch(function(createErr) {
                         return res.status(500).json({ error: "Error creating user" });
                     });
                 });
             } else {
                 return res.status(409).json({ error: "User already exists" });
             }
         })
         .catch(function(err) {
             return res.status(500).json({ error: "Database error" });
         });
    }
};


