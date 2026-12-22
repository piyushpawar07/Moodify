const authModel = require('../models/auth.model');
const blacklistModel = require('../models/blacklist.model');
const jwt = require('jsonwebtoken');
const redis = require('../config/cache');

async function authUser(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"Token not Provided"
        })
    }

    //Checking token blacklist in redis instead of DB
    // blacklistModel.findOne({
    //     token: token____
    // })
    const isTokenBlacklisted = await redis.get(token)

    if(isTokenBlacklisted){
        return res.status(401).json({
            message:"Invalid Credentials"
        })
    }

    try{
        const decoded = jwt.verify(
        token,process.env.JWT_SECRET
       )
       
       req.user = decoded;
    }catch(err){
        return res.status(401).json({
            message:"Invalid Token"
        })
    }


    next();
}

module.exports = authUser;