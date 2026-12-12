const redis = require('redis');

const redisclient = redis.createClient({
    username: process.env.REDIS_USERNAME || 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: process.env.REDIS_HOST || 'cave-fortunate-strong-60690.db.redis.io',
        port: Number(process.env.REDIS_PORT) || 15241
    }
});

redisclient.on('error', (err) => console.error('Redis Client Error:', err));

module.exports = redisclient;