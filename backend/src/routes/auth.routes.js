
const authRouter = require('express').Router();
const authController = require('../controllers/auth.controller');

authRouter.post('/register',authController.authRegister); 
authRouter.post('/login',authController.authLogin);

module.exports = authRouter;