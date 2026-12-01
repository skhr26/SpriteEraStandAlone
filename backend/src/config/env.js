import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (value) => {
  if (!value) return ['http://localhost:3000', 'http://localhost:5173'];
  return value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
};

export default env;
