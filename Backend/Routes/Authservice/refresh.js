import express from "express";
import { newRefreshJti, refreshCookieOptions, signAccessToken, signRefreshToken, verifyRefresh } from "../../utils/jwt.js";
import User from "../../DB/Model/user.js";


const router=express.Router();


router.get('/refresh', async (req, res) => {
  const token = req.cookies?.rt;
  console.log(token);
  if (!token) return res.status(401).json({ ok:false, message:'No refresh token' });

  let payload;
  try {
    payload = verifyRefresh(token);
  // console.log("hello this is baby refresh 2")
  } catch(e) {
    console.log(e);
    return res.status(401).json({ ok:false, message:'Invalid refresh' });
  }

  const user = await User.findById(payload.sub);
  // console.log("user from refresh before setting currentRefreshTokenId",user);

  if (!user) return res.status(401).json({ ok:false, message:'User not found' });

  // check jti matches the latest one (rotation)
  if (user.currentRefreshTokenId !== payload.jti) {
    console.log(payload.jti);
    console.log(user.currentRefreshTokenId,"\n");
    return res.status(401).json({ ok:false, message:'Stale refresh token' });
  }

  // rotate jti
  const newJti = newRefreshJti();
  user.currentRefreshTokenId = newJti;
  const l=await user.save();
  // console.log("user from refresh after setting currentRefreshTokenId",l);
  // console.log("hello this is baby refresh")
  const newRefresh = signRefreshToken(user._id, newJti);
  res.clearCookie('rt', { path: '/' });
  res.clearCookie('rt', { path: '/auth/refresh' });
  res.cookie('rt', newRefresh, refreshCookieOptions);

  const access = signAccessToken(user);
  // console.log("access:",access);
  return res.json({ ok:true, accessToken: access });
});

export default router;