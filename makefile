.PHONY: install dev clean backend frontend help

help:
	@echo "Available commands:"
	@echo "  make install    - Install dependencies for both frontend and backend"
	@echo "  make dev        - Start backend and frontend automatically"
	@echo "  make backend    - Start backend server on port 3000"
	@echo "  make frontend   - Start frontend server on port 5173"
	@echo "  make clean      - Clean node_modules and dist folders"

install:
	cd klaire-backend && npm install
	cd klaire-frontend && npm install

backend:
	cd klaire-backend && npm run start:dev

frontend:
	cd klaire-frontend && npm run dev

dev:
	@echo "Starting backend..."
	cd klaire-backend && npm run start:dev &
	@sleep 3
	@echo "Starting frontend..."
	cd klaire-frontend && npm run dev

clean:
	cd klaire-backend && rm -rf node_modules dist
	cd klaire-frontend && rm -rf node_modules dist