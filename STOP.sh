#!/bin/bash

# Connect on Time - Stop Script

echo "🛑 Stopping Connect on Time..."

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    COMPOSE_CMD="docker compose"
else
    COMPOSE_CMD="docker-compose"
fi

# Stop all services
$COMPOSE_CMD down

if [ $? -eq 0 ]; then
    echo "✅ All services stopped successfully"
    echo ""
    echo "ℹ️  To remove all data (including database):"
    echo "   $COMPOSE_CMD down -v"
else
    echo "❌ Failed to stop services"
    exit 1
fi
