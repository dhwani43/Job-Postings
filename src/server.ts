import 'reflect-metadata';
import './di/container';
import { createApp } from './app';
import { databaseConnection } from '@config/database.config';
import { config } from '@config/app.config';
import { logger } from '@shared/logger/Logger';

/**
 * Server entry point
 */
class Server {
  private app = createApp();

  /**
   * Start server
   */
  async start(): Promise<void> {
    try {
      logger.info('Connecting to database...');
      await databaseConnection.connect();

      this.app.listen(config.port, '0.0.0.0', () => {
        logger.info(`Server started successfully`, {
          port: config.port,
          environment: config.env,
        });
        logger.info(`API endpoint: http://localhost:${config.port}/api/v1/job-postings`);
      });

      this.setupGracefulShutdown();
    } catch (error) {
      logger.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  /**
   * Setup graceful shutdown handlers
   */
  private setupGracefulShutdown(): void {
    const shutdown = async (signal: string) => {
      logger.info(`${signal} received, shutting down gracefully...`);

      try {
        // Disconnect from database
        await databaseConnection.disconnect();
        logger.info('Database disconnected');

        logger.info('Server shut down successfully');
        process.exit(0);
      } catch (error) {
        logger.error('Error during shutdown:', error);
        process.exit(1);
      }
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  }
}

// Start server
const server = new Server();
server.start();

