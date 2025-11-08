// src/models/TempUser.js
import mongoose from 'mongoose';

const tempUserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      // ❌ REMOVE: unique: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      // ❌ REMOVE: unique: true
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    verificationToken: {
      type: String,
      required: true,
    },

    tokenExpiresAt: {
      type: Date,
      required: true,
    },

    authProvider: {
      type: String,
      enum: ['local', 'github', 'google'],
      default: 'local',
    },

    authProviderId: String,

    createdAt: {
      type: Date,
      default: Date.now,
      expires: 86400,
    },
  },
  {
    timestamps: false,
  }
);

// ✅ DEFINE INDEXES ONCE HERE (with unique constraint)
tempUserSchema.index({ email: 1 }, { unique: true });
tempUserSchema.index({ username: 1 }, { unique: true });
tempUserSchema.index({ verificationToken: 1 });

const TempUser = mongoose.model('TempUser', tempUserSchema);
export default TempUser;
