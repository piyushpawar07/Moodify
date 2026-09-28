const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const authModel = require('../models/auth.model');
const blacklistmodel = require('../models/blacklist.model');
const redis = require('../config/cache')

// Frontend and API may live on different sites (localhost -> onrender.com),
// so in production the cookie must be SameSite=None + Secure to be sent back.
// Render sets RENDER=true automatically, so this works even without NODE_ENV.
const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER);
const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    maxAge: 24 * 60 * 60 * 1000
};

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
   
    res.cookie('token', token, cookieOptions);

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

    const user = await authModel.findOne({email:email}).select('+password');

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

    res.cookie('token', token, cookieOptions);

    res.status(200).json({
        Message : "User logged in successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    });

}

async function getMe(req,res){
    const user  = await authModel.findById(req.user.id);

    if(!user){
        return res.status(404).json({
            message:"User not found"
        })
    }

    res.status(200).json({
        message:"User fetched successfully",
        user: user
        }
    );

}

async function logout(req,res){
    const token = req.cookies.token;

    if(!token){
        return res.status(400).json({
            message:"User is not logged in"
        })
    }
    res.clearCookie('token', { ...cookieOptions, maxAge: undefined });

    // token is blacklisted in redis instead of mongodb
        // const blacklistedToken = new blacklistmodel({token: token});
        // await blacklistedToken.save();
    redis.set(token,Date.now().toString(),"EX",60*60)

    res.status(200).json({
        message:"User logged out successfully"
    });
}

module.exports = {
    authRegister,
    authLogin,
    getMe,
    logout
}