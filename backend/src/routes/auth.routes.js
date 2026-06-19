
const authRouter = require('express').Router();
const authController = require('../controllers/auth.controller');
const authUser = require('../middlewares/identifyUser');

authRouter.post('/register',authController.authRegister); 
authRouter.post('/login',authController.authLogin);
authRouter.get('/getMe',authUser,authController.getMe);
authRouter.post('/logout',authController.logout);

module.exports = authRouter;