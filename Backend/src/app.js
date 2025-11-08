// src/app.js
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { config } from './config/environment.js';
import { logger } from './utils/logger.js';

// Import routes
import authRoutes from './routes/auth.routes.js';
import oauthRoutes from './routes/oauth.routes.js';
import userRoutes from './routes/user.routes.js';
import webhookRoutes from './routes/webhook.routes.js';
import testingRoutes from './routes/testing.routes.js';

// Import middleware
import { errorHandler } from './middleware/errorHandler.middleware.js';

const app = express();

// ==================== MIDDLEWARE ====================

// CORS
app.use(cors({
  origin: config.server.allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cookieParser());

// ==================== ROUTES ====================

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    ok: true,
    status: 'OK', 
    message: 'Authentication Service is running',
    environment: config.server.nodeEnv,
    timestamp: new Date().toISOString()
  });
});



// API routes - Clean mounting
app.use('/api/auth', authRoutes);
app.use('/api/oauth', oauthRoutes);
app.use('/api/user', userRoutes);
app.use('/api/webhooks', webhookRoutes);
app.use('/api/auth/test', testingRoutes);

// ==================== 404 HANDLER ====================

app.use((req, res) => {
  res.status(404).json({ 
    ok: false, 
    message: 'Endpoint not found',
    path: req.originalUrl,
    method: req.method,
    hint: 'Check your request path and method'
  });
});

// ==================== ERROR HANDLER ====================

app.use(errorHandler);

export default app;
