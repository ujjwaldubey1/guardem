// Database configuration
// This config is registered via registerAs('database') in app.config.ts
// Access via: configService.get<string>('database.host')
//
// TypeORM connection is set up in app.module.ts using this namespace.
// For entity-specific configs, add them to the entities/ directory.
export { databaseConfig } from './app.config';
