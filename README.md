# Install dependencies for all packages
npm install

# Frontend dev starts Next.js
cd apps/web && npm run dev

# Backend dev starts Express server
cd apps/api && npm run dev

# Smart contract dev compiles contracts
cd packages/contracts && npx hardhat compile

# Run everything at once (from root)
npm run dev