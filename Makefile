.PHONY: dev staging prod down

# Menjalankan environment development
dev:
	docker-compose -f docker-compose.dev.yml up -d --build

# Menjalankan environment staging
staging:
	docker-compose -f docker-compose.staging.yml up -d --build

# Menjalankan environment production
prod:
	docker-compose -f docker-compose.prod.yml up -d --build

# Mematikan semua container dari compose dev
down:
	docker-compose -f docker-compose.dev.yml down
	docker-compose -f docker-compose.staging.yml down
	docker-compose -f docker-compose.prod.yml down

# Melihat logs dari dev
logs:
	docker-compose -f docker-compose.dev.yml logs -f
