// Blockchain configuration
// This config is registered via registerAs('blockchain') in app.config.ts
// Access via: configService.get<string>('blockchain.network')
//
// Used by EscrowModule for on-chain interactions via Ethers.js / Viem.
export { blockchainConfig } from './app.config';
