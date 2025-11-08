// src/models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    // Basic Info - NO index/unique in field definition
    username: {
      type: String,
      sparse: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      // ✅ REMOVE EVERYTHING: no index, no unique
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      // ✅ NO index, NO unique
    },

    password: {
      type: String,
      select: false,
    },

    // Profile
    profile: {
      firstName: String,
      lastName: String,
      avatar: String,
      bio: String,
      phone: String,
    },

    // Authentication
    authProvider: {
      type: String,
      enum: ['local', 'github', 'google'],
      default: 'local',
      required: true,
    },

    authProviderId: {
      type: String,
      sparse: true,
      // ✅ NO index, NO unique
    },

    // Email Verification
    emailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerifiedAt: {
      type: Date,
      default: null,
    },

    // JWT Token Management
    currentRefreshTokenId: {
      type: String,
      default: null,
    },

    // Account Status
    isActive: {
      type: Boolean,
      default: true,
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },

    updatedAt: {
      type: Date,
      default: Date.now,
    },
        isTestUser: {
            type: Boolean,
            default: false,
        },

  },
  {
    timestamps: true,
  }
);

// ✅ ALL INDEXES DEFINED HERE ONCE
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ username: 1 }, { unique: true, sparse: true });
userSchema.index({ authProviderId: 1 }, { unique: true, sparse: true });
userSchema.index({ createdAt: -1 });

// Middleware
userSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const User = mongoose.model('User', userSchema);
export default User;
