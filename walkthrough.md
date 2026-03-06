# Guardem Backend Setup — Walkthrough

## What Was Done

Scaffolded a production-grade **NestJS backend** inside `apps/api/` of the existing Guardem Turborepo monorepo, completing all 5 setup phases.

## Key Decision

The workspace was already a **Turborepo monorepo** (`apps/api`, `apps/web`, `packages/contracts`, `packages/shared`), so instead of creating a separate `guardem-backend` project, NestJS was scaffolded **directly inside `apps/api/`** to fit the existing structure.

### Issues Fixed
- **`turbo.json`** had gitignore content accidentally pasted after valid JSON — truncated to valid JSON
- **Empty `package.json`** files in `apps/web`, `packages/contracts`, `packages/shared` broke npm workspace resolution — populated with minimal valid JSON

---

## Files Created / Modified

### Root Level
| File | Action | Description |
|------|--------|-------------|
| [turbo.json](file:///c:/Users/EK522WS/guardem/turbo.json) | Fixed | Removed malformed content |
| [.env.example](file:///c:/Users/EK522WS/guardem/.env.example) | Populated | Root-level env template |

### `apps/api/` — Project Config
| File | Description |
|------|-------------|
| [package.json](file:///c:/Users/EK522WS/guardem/apps/api/package.json) | 40+ dependencies (NestJS, TypeORM, JWT, ethers, Socket.IO, BullMQ, etc.) |
| [tsconfig.json](file:///c:/Users/EK522WS/guardem/apps/api/tsconfig.json) | Strict TS with decorators, path aliases (`@common/*`, `@config/*`, etc.) |
| [tsconfig.build.json](file:///c:/Users/EK522WS/guardem/apps/api/tsconfig.build.json) | Build config excluding tests |
| [nest-cli.json](file:///c:/Users/EK522WS/guardem/apps/api/nest-cli.json) | NestJS CLI config |
| [.env.example](file:///c:/Users/EK522WS/guardem/apps/api/.env.example) | Full env template (DB, JWT, Redis, Blockchain, SMTP, Encryption) |

### `apps/api/src/` — Source Structure

```
src/
├── main.ts                    ← Bootstrap (Helmet, CORS, ValidationPipe, /api/v1 prefix)
├── app.module.ts              ← Root module (ConfigModule + TypeORM + Throttler)
├── app.controller.ts          ← Health check: GET /api/v1/health
├── app.service.ts             ← Health check service
├── config/
│   ├── app.config.ts          ← Joi validation + 7 registerAs() namespaces
│   ├── database.config.ts     ← Re-export
│   ├── jwt.config.ts          ← Re-export
│   ├── redis.config.ts        ← Re-export
│   ├── blockchain.config.ts   ← Re-export
│   └── index.ts               ← Barrel export
├── common/
│   ├── decorators/index.ts    ← @CurrentUser, @Roles, @Public, @WalletAuth
│   ├── filters/index.ts       ← HttpExceptionFilter, TypeOrmExceptionFilter
│   ├── guards/index.ts        ← JwtAuthGuard, RolesGuard, WalletAuthGuard
│   ├── interceptors/index.ts  ← LoggingInterceptor, TransformInterceptor
│   ├── pipes/index.ts         ← ParseUUIDPipe, ParseEthAddressPipe
│   └── utils/index.ts         ← encryptCardData, verifyEthSignature
├── modules/
│   ├── auth/index.ts          ← JWT + wallet signature auth
│   ├── users/index.ts         ← User profiles & accounts
│   ├── offers/index.ts        ← Gift card listings
│   ├── trades/index.ts        ← Trade lifecycle state machine
│   ├── escrow/index.ts        ← On-chain USDC escrow
│   ├── chat/index.ts          ← Real-time Socket.IO chat
│   ├── disputes/index.ts      ← Dispute resolution
│   ├── notifications/index.ts ← Email + in-app notifications
│   ├── ratings/index.ts       ← User reputation system
│   └── admin/index.ts         ← Platform administration
└── database/
    ├── entities/index.ts
    ├── migrations/index.ts
    └── seeds/index.ts
```

### Dev Tooling
| File | Description |
|------|-------------|
| [docker-compose.yml](file:///c:/Users/EK522WS/guardem/apps/api/docker-compose.yml) | PostgreSQL 15 + Redis 7 (health checks, persistent volumes) |
| [docker-compose.override.yml](file:///c:/Users/EK522WS/guardem/apps/api/docker-compose.override.yml) | Local dev overrides |
| [Makefile](file:///c:/Users/EK522WS/guardem/apps/api/Makefile) | `make up/down/logs/psql/redis-cli/reset/status` |
| [scripts/wait-for-db.sh](file:///c:/Users/EK522WS/guardem/apps/api/scripts/wait-for-db.sh) | Polls postgres, 30s timeout |

---

## Verification Results

| Check | Result |
|-------|--------|
| `npm install` | ✅ 1013 packages installed, no peer conflicts |
| `npx tsc --noEmit` | ✅ 0 errors |
| Folder structure | ✅ Matches spec exactly |

---

## Next Steps

1. **Copy `.env.example` → `.env`** and fill in real values:
   ```bash
   cp apps/api/.env.example apps/api/.env
   ```

2. **Start infrastructure** (requires Docker):
   ```bash
   cd apps/api && docker-compose up -d
   ```

3. **Verify services**:
   ```bash
   # PostgreSQL
   docker exec -it guardem-postgres psql -U postgres -d guardem -c "SELECT 1"
   
   # Redis
   docker exec -it guardem-redis redis-cli ping
   ```

4. **Start dev server**:
   ```bash
   cd apps/api && npm run start:dev
   ```

5. **Test health endpoint**:
   ```
   GET http://localhost:3000/api/v1/health
   ```

6. **Connection strings** for DB tools:
   ```
   postgresql://postgres:yourpassword@localhost:5432/guardem
   ```
