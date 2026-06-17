const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const authModel = require('../models/auth.model');
const { getMaxListeners } = require('../app');


async function authRegister(req,res){
    const {username,email,password} = req.body;

    const isAlreadyRegistered = await authModel.findOne({
        $or:[
          {username:username},
          {email:email}
        ]
    });

    if(isAlreadyRegistered){
        return res.status(400).json({
            Message : "User is already registered"
        })
    }

    const hashedpassword = await bcrypt.hash(password,10);

    const user = await authModel.create({
        username:username,
        email:email,
        password:hashedpassword
    });

    const token = jwt.sign(
    {
        id: user._id,
        username: user.username
    },
    process.env.JWT_SECRET,
    {
        expiresIn: '1d'
    });
   
    res.cookie('token', token);

    res.status(201).json({
        Message : "User registered successfully",
        user : {
            id: user._id,
            username: user.username,
            email: user.email
    }});

}

async function authLogin(req,res){
    const {email,password} = req.body;

    const user = await authModel.findOne({email:email});

    if(!user){
        return res.status(400).json({
            Message : "User is not registered"
        })
    }

    const isPasswordCorrect = await bcrypt.compare(password,user.password);

    if(!isPasswordCorrect){
        return res.status(400).json({
            Message : "Invalid credentials"
        })
    }

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d'
        });

    res.cookie('token', token, {
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000
    });

    res.status(200).json({
        Message : "User logged in successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    });

}

module.exports = {
    authRegister,
    authLogin
}