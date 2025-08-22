// utils/jwtUtils.js
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const JWT_CONFIG = {
  secret: process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex'),
  expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  issuer: process.env.JWT_ISSUER || 'bike-parking-app',
  audience: process.env.JWT_AUDIENCE || 'bike-parking-users'
};

export const generateToken = (payload) => {
  return jwt.sign(payload, JWT_CONFIG.secret, {
    expiresIn: JWT_CONFIG.expiresIn,
    issuer: JWT_CONFIG.issuer,
    audience: JWT_CONFIG.audience,
    jwtid: crypto.randomBytes(16).toString('hex') // unique JWT ID
  });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_CONFIG.secret, {
      issuer: JWT_CONFIG.issuer,
      audience: JWT_CONFIG.audience
    });
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

export const decodeToken = (token) => {
  return jwt.decode(token);
};

// For key rotation in future
export const setNewSecret = (newSecret) => {
  JWT_CONFIG.secret = newSecret;
};