#!/bin/sh
cd $1 || exit

echo "Starting tests..."

echo "setting up configurations"
cp .env.example .env

docker compose up -d --no-build

sleep 10

docker compose exec backend npm ci

docker compose exec backend node ace generate:key
docker compose exec backend node ace migration:run
docker compose exec backend node ace db:seed

echo "Running tests..."

docker compose exec backend npm run coverage

echo "End of tests"