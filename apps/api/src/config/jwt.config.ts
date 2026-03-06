// JWT configuration
// This config is registered via registerAs('jwt') in app.config.ts
// Access via: configService.get<string>('jwt.secret')
//
// Used by AuthModule for access token and refresh token generation.
export { jwtConfig } from './app.config';
