// JWT secret and helpers
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

const signToken = (payload) => jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
const verifyToken = (token) => jwt.verify(token, JWT_SECRET);

module.exports = { JWT_SECRET, signToken, verifyToken };
