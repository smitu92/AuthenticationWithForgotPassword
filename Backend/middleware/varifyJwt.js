

// import jwt from "jsonwebtoken";          // 1️⃣  Use jsonwebtoken, not zod
// import dotenv from "dotenv";

// dotenv.config();                          // 2️⃣  Keep secrets in .env
// const SECRET_KEY = process.env.JWT_SECRET || "dev‑only‑fallback";
// const secreatKey="smit89899adh";

// export const verifyJWT = (req, res, next) => {
//   const authHeader = req.headers.authorization;   // 3️⃣  Header key is authorization

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "No token provided" });
//   }

//   const token = authHeader.split(" ")[1];         // 4️⃣  Extract the token part
//   console.log(token);
//   console.log(SECRET_KEY);
//   console.log(secreatKey);

//   try {
//     const decoded = jwt.verify(token, secreatKey); // 5️⃣  Verify token
//     req.user = decoded;                            // 6️⃣  Attach payload to request
//     next();                                        // 7️⃣  Hand off to next middleware/route
//   } catch (err) {
//     console.error(err);
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// middleware/requireAuth.js
import { verifyAccess } from '../utils/jwt.js';

export function requireSessionOrJwt(req, res, next) {
  // 1) Passport session?
  console.log('req.isAuthenticated()', req.isAuthenticated?.());
console.log('req.session', req.session);
  if (req.isAuthenticated?.() && req.user) {
    req.userId = req.user._id?.toString?.() ?? req.user.id;
    return next();
  }

  // 2) JWT?
  const hdr = req.headers.authorization || '';
  const [, token] = hdr.split(' ');
  if (token) {
    try {
      const payload = verifyAccess(token);
      req.userId = payload.sub;
      return next();
    } catch (err) {
      console.error('JWT verification failed:', err?.message);
      // fall through to 401
    }
  }

  // 3) Neither -> respond appropriately for API/SPAs
  // If you want a redirect for browser navigation:
  // return res.status(401).redirect('http://localhost:5173/login');

  // For APIs, JSON is friendlier:
  return res.status(401).json({ ok: false, message: 'Unauthorized' });
}
