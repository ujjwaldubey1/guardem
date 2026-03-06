// Redis configuration
// This config is registered via registerAs('redis') in app.config.ts
// Access via: configService.get<string>('redis.host')
//
// Used for caching (CacheModule), sessions, and BullMQ job queues.
export { redisConfig } from './app.config';
