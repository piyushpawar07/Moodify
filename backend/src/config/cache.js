const Redis = require('ioredis').default;

const redis = Redis.createClient({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASSWORD
});

redis.on('connect',()=>{
    console.log('Server is connected to Redis');
})

module.exports = redis;