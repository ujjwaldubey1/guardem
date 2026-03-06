# ──────────────────────────────────────────────────────────────
# Guardem Backend — Development Commands
# ──────────────────────────────────────────────────────────────

.PHONY: up down logs psql redis-cli reset status

## Start all services in background
up:
	docker-compose up -d
	@echo "✅ Services started. Run 'make status' to check."

## Stop all services
down:
	docker-compose down
	@echo "✅ Services stopped."

## Follow logs from all services
logs:
	docker-compose logs -f

## Connect to PostgreSQL CLI
psql:
	docker exec -it guardem-postgres psql -U postgres -d guardem

## Connect to Redis CLI
redis-cli:
	docker exec -it guardem-redis redis-cli

## Tear down everything including volumes and restart fresh
reset:
	@echo "⚠️  WARNING: This will delete ALL data (postgres + redis volumes)!"
	@echo "Press Ctrl+C to cancel, or wait 5 seconds to continue..."
	@ping -n 6 127.0.0.1 >nul 2>&1 || sleep 5
	docker-compose down -v
	docker-compose up -d
	@echo "✅ Fresh restart complete."

## Show running containers
status:
	docker-compose ps
