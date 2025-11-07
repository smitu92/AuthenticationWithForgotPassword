import express from 'express';
import { CLIENTS, CODES, PENDING } from '../lib/config.js';
import { sha256Base64Url } from '../lib/pkce.js';
import User from '../../DB/Model/user.js';
import { newRefreshJti, refreshCookieOptions, signAccessToken, signRefreshToken } from '../../utils/jwt.js';

const router=express.Router();

router.post("/token",async (req,res)=>{
    console.log("hello im the token guys , i came from 5174");
    const {
         code, client_id, redirect_uri,
           grant_type,code_verifier
    }=req.body;

    // const pending=PENDING.get(state);
    // if(!pending) return res.status(400).json({message:"missing/expired state"});
      if (grant_type && grant_type !== "authorization_code") {
    return res.status(400).json({ error: "unsupported_grant_type" });
  }
  if (!code || !code_verifier || !client_id || !redirect_uri) {
    return res.status(400).json({ error: "invalid_request" });
  }
    const data = CODES.get(code);
    console.log(data);
  if (!data) return res.status(400).json({ error: "invalid_code" });
    if (data.exp<=Date.now()) {
         return res.status(204).json("ur time is out i meant to login not ur life");
    }
    const client = CLIENTS[client_id];
    if (!client) return res.status(400).json({message:"unknown client"});
    // console.log(CODES);
    if (data.redirect_uri!==redirect_uri) return res.status(400).json({message:"redirect_uri mismatch"});
    // if (code_challenge_method !== "S256") return res.status(400).json({message:"code_challenge_method mismatch"});
    // if (code!==data.code) return res.status(400).json({
    //     message:"ur not that same person , are u hacker ? yes then give me ur contact number"
    // });

    const code_challenge=data.code_challenge;
    const bcode_challenge=await sha256Base64Url(code_verifier);
    if(code_challenge!=bcode_challenge) return res.status(500).json({
        funnymessage:"for ur safty u should try again cuz i feel ur not that same person , are u again hacker bhai",
        message:"something went wrong , please try again",
        status:false,
        login:false
    });
    const jti = newRefreshJti();
    const userId=data.sub;
      const user=await User.findById(userId);
      if (!user.authProvider) {
           user.authProvider="local";
      }
      if (!user) {return res.status().json({message:"failed fetch user details ",login:false})};
      user.currentRefreshTokenId = jti;
      const u=await user.save();
      console.log(u);
      const refresh = signRefreshToken(user._id, jti);
      res.clearCookie('rt', { path: '/' });
      res.clearCookie('rt', { path: '/authservice/refresh' });
      res.cookie('rt', refresh, refreshCookieOptions);
      const access = signAccessToken(user);
      return res.status(200).json({ ok:true, accessToken: access });


})

export default router;