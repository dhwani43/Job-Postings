import Joi from 'joi';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Environment configuration schema
 */
const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().default(3000),
  MONGODB_URI: Joi.string().required(),
  MONGODB_POOL_SIZE: Joi.number().default(10),
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'info', 'debug')
    .default('info'),
  DEFAULT_PAGE_SIZE: Joi.number().default(10),
  MAX_PAGE_SIZE: Joi.number().default(100),
})
  .unknown()
  .required();

/**
 * Validate environment variables
 */
const { error, value: envVars } = envSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

/**
 * Application configuration object
 */
export const config = {
  env: envVars.NODE_ENV as string,
  port: envVars.PORT as number,
  mongodb: {
    uri: envVars.MONGODB_URI as string,
    poolSize: envVars.MONGODB_POOL_SIZE as number,
  },
  logging: {
    level: envVars.LOG_LEVEL as string,
  },
  pagination: {
    defaultPageSize: envVars.DEFAULT_PAGE_SIZE as number,
    maxPageSize: envVars.MAX_PAGE_SIZE as number,
  },
};

