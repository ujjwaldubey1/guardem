import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';

// ── Joi Validation Schema ───────────────────────────────────────────
// App crashes on startup with a clear message if any required var is missing
export const envValidationSchema = Joi.object({
  // App
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test', 'staging')
    .default('development'),
  PORT: Joi.number().default(3000),

  // Database
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().default(5432),
  DB_NAME: Joi.string().required(),
  DB_USER: Joi.string().required(),
  DB_PASS: Joi.string().required(),

  // JWT
  JWT_SECRET: Joi.string().required().min(16),
  JWT_EXPIRES_IN: Joi.string().default('15m'),
  JWT_REFRESH_SECRET: Joi.string().required().min(16),
  JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),

  // Redis
  REDIS_HOST: Joi.string().default('localhost'),
  REDIS_PORT: Joi.number().default(6379),
  REDIS_PASSWORD: Joi.string().allow('').default(''),

  // Blockchain
  ALCHEMY_API_KEY: Joi.string().allow('').default(''),
  BLOCKCHAIN_NETWORK: Joi.string().default('base-sepolia'),
  ESCROW_CONTRACT_ADDRESS: Joi.string().allow('').default(''),
  PLATFORM_WALLET_PRIVATE_KEY: Joi.string().allow('').default(''),
  USDC_CONTRACT_ADDRESS: Joi.string().allow('').default(''),

  // Email
  SMTP_HOST: Joi.string().default('smtp.resend.com'),
  SMTP_PORT: Joi.number().default(465),
  SMTP_USER: Joi.string().allow('').default(''),
  SMTP_PASS: Joi.string().allow('').default(''),
  EMAIL_FROM: Joi.string().default('noreply@guardem.com'),

  // Encryption
  CARD_ENCRYPTION_KEY: Joi.string().allow('').default(''),
  ENCRYPTION_IV_LENGTH: Joi.number().default(16),

  // Admin
  ADMIN_JWT_SECRET: Joi.string().allow('').default(''),
  FRONTEND_URL: Joi.string().default('http://localhost:3001'),
});

// ── Namespaced Config Registrations ─────────────────────────────────

export const appConfig = registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3001',
  adminJwtSecret: process.env.ADMIN_JWT_SECRET,
}));

export const databaseConfig = registerAs('database', () => ({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  name: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
}));

export const jwtConfig = registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  refreshSecret: process.env.JWT_REFRESH_SECRET,
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
}));

export const redisConfig = registerAs('redis', () => ({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
  password: process.env.REDIS_PASSWORD || '',
}));

export const blockchainConfig = registerAs('blockchain', () => ({
  alchemyApiKey: process.env.ALCHEMY_API_KEY,
  network: process.env.BLOCKCHAIN_NETWORK || 'base-sepolia',
  escrowContractAddress: process.env.ESCROW_CONTRACT_ADDRESS,
  platformWalletPrivateKey: process.env.PLATFORM_WALLET_PRIVATE_KEY,
  usdcContractAddress: process.env.USDC_CONTRACT_ADDRESS,
}));

export const emailConfig = registerAs('email', () => ({
  host: process.env.SMTP_HOST || 'smtp.resend.com',
  port: parseInt(process.env.SMTP_PORT || '465', 10),
  user: process.env.SMTP_USER,
  pass: process.env.SMTP_PASS,
  from: process.env.EMAIL_FROM || 'noreply@guardem.com',
}));

export const encryptionConfig = registerAs('encryption', () => ({
  cardEncryptionKey: process.env.CARD_ENCRYPTION_KEY,
  ivLength: parseInt(process.env.ENCRYPTION_IV_LENGTH || '16', 10),
}));

// ── Usage Example ───────────────────────────────────────────────────
// import { ConfigService } from '@nestjs/config';
//
// @Injectable()
// export class SomeService {
//   constructor(private config: ConfigService) {}
//
//   example() {
//     const dbHost = this.config.get<string>('database.host');
//     const jwtSecret = this.config.get<string>('jwt.secret');
//     const network = this.config.get<string>('blockchain.network');
//   }
// }
