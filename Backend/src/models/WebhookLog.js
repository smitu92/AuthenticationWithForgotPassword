// src/models/WebhookLog.js
import mongoose from 'mongoose';

const webhookLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    eventType: {
      type: String,
      enum: ['user.created', 'user.updated', 'user.deleted', 'password.reset'],
      required: true,
    },

    payload: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    status: {
      type: String,
      enum: ['pending', 'success', 'failed'],
      default: 'pending',
    },

    httpStatus: Number,

    response: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    error: String,

    retryCount: {
      type: Number,
      default: 0,
    },

    maxRetries: {
      type: Number,
      default: 3,
    },

    nextRetryAt: {
      type: Date,
      default: null,
    },

    webhookId: {
      type: String,
      required: true,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: false,
  }
);

// ✅ DEFINE INDEXES ONCE HERE
webhookLogSchema.index({ userId: 1 });
webhookLogSchema.index({ webhookId: 1 });
webhookLogSchema.index({ createdAt: -1 });

const WebhookLog = mongoose.model('WebhookLog', webhookLogSchema);
export default WebhookLog;
