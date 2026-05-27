# Masterhaul Logistics Core Orchestration Pipeline Engine
.PHONY: dev up down restart clean logs status Help

# Default target runs when you type just 'make'
.DEFAULT_GOAL := help

help:
	@echo "================================================================="
	@echo " MASTERHAUL LOGISTICS RUNTIME MANAGEMENT UTILITY                "
	@echo "================================================================="
	@echo "  make up       - Spin up local Docker containers (Mailpit SMTP Server)"
	@echo "  make dev      - Execute Next.js dev compiler with optimized IPv4 DNS"
	@echo "  make down     - Stop and teardown all active project containers"
	@echo "  make restart  - Bounce the local environment stack"
	@echo "  make clean    - Wipe Next.js build caches and node modules keys"
	@echo "  make logs     - View real-time container dispatch logs"
	@echo "  make status   - Verify port configurations and container states"
	@echo "================================================================="

up:
	@echo "[SYSTEM] Initializing background local SMTP routing containers..."
	docker compose up -d
	@echo "[SYSTEM] Mailpit Web Console available at http://localhost:8025"

dev:
	@echo "[SYSTEM] Synchronizing local routing definitions..."
	NODE_OPTIONS='--dns-result-order=ipv4first' npx next dev

down:
	@echo "[SYSTEM] Tearing down background infrastructure nodes..."
	docker compose down

restart:
	@echo "[SYSTEM] Cycling infrastructure layers..."
	docker compose down
	docker compose up -d
	@echo "[SYSTEM] Core components recycled successfully."

clean:
	@echo "[SYSTEM] Purging artifact cache layouts..."
	rm -rf .next
	rm -rf out
	rm -rf dist
	@echo "[SYSTEM] Operational footprint successfully reset."

logs:
	docker compose logs -f

status:
	docker compose ps