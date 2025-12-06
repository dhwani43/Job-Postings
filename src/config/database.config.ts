import mongoose from 'mongoose';
import { config } from './app.config';
import { logger } from '@shared/logger/Logger';

/**
 * Database connection with retry logic
 */
export class DatabaseConnection {
  private static instance: DatabaseConnection;
  private isConnected = false;
  private maxRetries = 5;
  private retryDelay = 5000;

  private constructor() {}

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  /**
   * Connect to MongoDB with retry logic
   */
  public async connect(): Promise<void> {
    if (this.isConnected) {
      logger.info('Database already connected');
      return;
    }

    let retries = 0;

    while (retries < this.maxRetries) {
      try {
        await mongoose.connect(config.mongodb.uri, {
          maxPoolSize: config.mongodb.poolSize,
        });

        this.isConnected = true;
        logger.info('Database connected successfully');

        mongoose.connection.on('error', (err) => {
          logger.error('Database connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
          logger.warn('Database disconnected');
          this.isConnected = false;
        });

        return;
      } catch (error) {
        retries += 1;
        logger.error(`Database connection attempt ${retries} failed:`, error);

        if (retries < this.maxRetries) {
          logger.info(`Retrying in ${this.retryDelay / 1000} seconds...`);
          await this.sleep(this.retryDelay);
        } else {
          throw new Error('Failed to connect to database after maximum retries');
        }
      }
    }
  }

  /**
   * Disconnect from MongoDB
   */
  public async disconnect(): Promise<void> {
    if (!this.isConnected) {
      return;
    }

    await mongoose.disconnect();
    this.isConnected = false;
    logger.info('Database disconnected');
  }

  /**
   * Get connection status
   */
  public getConnectionStatus(): boolean {
    return this.isConnected;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }
}

export const databaseConnection = DatabaseConnection.getInstance();



