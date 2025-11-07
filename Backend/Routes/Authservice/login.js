import express from "express";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import User from "../../DB/Model/user.js";
import bcrypt from 'bcrypt';
import session from "express-session";
import { CLIENTS, CODES, PENDING } from "../lib/config.js";

const router = express.Router();



function b64url(buf) {
    return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function sha256b64url(input) {
    return b64url(crypto.createHash("sha256").update(input).digest());
}



router.get("/authorize", (req, res) => {
  const {
    response_type, client_id, redirect_uri,
    scope, state, code_challenge, code_challenge_method,type
  } = req.query;
  console.log(redirect_uri); 
  if (response_type !== "code") return res.status(400).send("invalid response_type");
  const client = CLIENTS[client_id];
  if (!client) return res.status(400).send("unknown client");
  if (redirect_uri!=redirect_uri) return res.status(400).send("redirect_uri mismatch");
  if (code_challenge_method !== "S256") return res.status(400).send("PKCE S256 required");
  if (!code_challenge || !state) return res.status(400).send("missing code_challenge/state");

  // save PKCE params tied to this STATE while user logs in
  PENDING.set(state, { client_id, redirect_uri, scope, code_challenge });

  return res.redirect(`http://localhost:5173/authservice/${type}?state=${encodeURIComponent(state)}`);
});

router.post("/login", async (req, res) => {
  try {
    const { state } = req.query;
    const pending = PENDING.get(state);
    if (!pending) return res.status(400).json({message:"missing/expired state"});

    const { email, password } = req.body || {};
    const user = await User.findOne({ email });
    if (!user) return res.status(422).json({ ok:false, message:"Invalid credentials", code: 'INVALID_EMAIL' });

    const ok = bcrypt.compare(password, user.password);
    if (!ok) return res.status(422).json({ ok:false, message:"Invalid credentials", code: 'INVALID_PASSWORD' });

    // issue short-lived authorization code
    const code = crypto.randomBytes(24).toString("hex");
    CODES.set(code, {
      client_id: pending.client_id,
      redirect_uri: pending.redirect_uri,
      code_challenge: pending.code_challenge,
      sub: user._id.toString(),
      exp: Date.now() + 2 * 60 * 1000,
    });
    PENDING.delete(state);

    // redirect back to Chat FE with code + state
    const url = new URL(pending.redirect_uri);
    url.searchParams.set("code", code);
    url.searchParams.set("state", state);
    console.log(url);
    return res.json({redirectUrl:url.toString()});
  } catch (e) {
    console.error(e);
    return res.status(500).json("server error");
  }
});

export default router;