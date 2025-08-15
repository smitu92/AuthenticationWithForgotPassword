// utils/jwt.js
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const ACCESS_TTL = '10m';  // short-lived
const REFRESH_TTL = '7d';  // long-lived

export function signAccessToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), email: user.email },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: ACCESS_TTL }
  );
}

export function newRefreshJti() {
  return crypto.randomUUID();
}

export function signRefreshToken(userId, jti) {
  return jwt.sign(
    { sub: userId.toString(), jti },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: REFRESH_TTL }
  );
}

export function verifyAccess(token) {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
}

export function verifyRefresh(token) {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
}

// cookie options for localhost
export const refreshCookieOptions = {
  httpOnly: true,
  secure: false,         // set true in prod (HTTPS)
  sameSite: 'lax',       // 'none' (+ secure:true) if truly cross-site in prod
  path: '/', // scope to refresh route
  maxAge: 7 * 24 * 60 * 60 * 1000,
};
