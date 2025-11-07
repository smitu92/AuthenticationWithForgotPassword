// Routes/user/index.js
import express from 'express';

import { requireSessionOrJwt } from '../../middleware/varifyJwt.js';
import User from '../../DB/Model/user.js';

const router = express.Router();

// GET /user/me -> current user info (protected)
router.get('/me', requireSessionOrJwt, async (req, res) => {
  const user = await User.findById(req.userId)
    .select('_id email username emailVerifiedAt createdAt profile');
    console.log("hsdkajhfkwehi2398fewnkdfsnkjdsafnkfj32qr4598 fsdkhjkdfjsna2389rfndlsm2r48 ure98342. jvsac;lkjkldfs3r48902",user);
  if (!user) return res.status(404).json({ ok:false, message:'User not found' });
  return res.json({ ok:true, user });
});

export default router;
