// src/models/AuthCode.js
import mongoose from 'mongoose';

const authCodeSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      // ❌ REMOVE: unique: true
    },

    clientId: {
      type: String,
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    redirectUri: {
      type: String,
      required: true,
    },

    codeChallenge: {
      type: String,
      required: true,
    },

    codeChallengeMethod: {
      type: String,
      enum: ['S256', 'plain'],
      default: 'S256',
    },

    scope: {
      type: String,
      default: 'profile email',
    },

    state: {
      type: String,
      required: true,
    },

    used: {
      type: Boolean,
      default: false,
    },

    usedAt: {
      type: Date,
      default: null,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
);

// ✅ DEFINE INDEXES ONCE HERE
authCodeSchema.index({ code: 1 }, { unique: true });
authCodeSchema.index({ userId: 1 });
authCodeSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const AuthCode = mongoose.model('AuthCode', authCodeSchema);
export default AuthCode;
