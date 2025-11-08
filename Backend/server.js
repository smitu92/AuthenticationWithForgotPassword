// server.js
import { config } from './src/config/environment.js';
import app from './src/app.js';
import { connectDB } from './src/config/database.js';
import { logger } from './src/utils/logger.js';

const PORT = config.server.port;

async function startServer() {
  try {
    // Connect to database
    await connectDB();
    logger.info('✅ Database connected');

    // Start server
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on http://localhost:${PORT}`);
      logger.info(`📧 Email: ${config.email.user}`);
    //   logger.info(`🔗 Frontend: ${config.frontend.url}`);
      logger.info(`⚙️  Environment: ${config.server.nodeEnv}`);
    });
  } catch (error) {
    logger.error('❌ Server startup failed:', error.message);
    process.exit(1);
  }
}

startServer();
