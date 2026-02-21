#!/bin/bash

# Connect on Time - Quick Start Script
# This script checks prerequisites and starts the application

echo "🚀 Connect on Time - Starting..."
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed!"
    echo "📥 Please install Docker Desktop from: https://www.docker.com/products/docker-desktop"
    exit 1
fi

# Check if Docker is running
if ! docker info &> /dev/null; then
    echo "❌ Docker is not running!"
    echo "▶️  Please start Docker Desktop and try again"
    exit 1
fi

echo "✅ Docker is installed and running"
echo ""

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "⚠️  docker-compose not found, using 'docker compose' instead"
    COMPOSE_CMD="docker compose"
else
    COMPOSE_CMD="docker-compose"
fi

echo "🛠️  Stopping any existing containers..."
$COMPOSE_CMD down 2>/dev/null

echo ""
echo "🏗️  Building and starting all services..."
echo "⏱️  This will take 2-3 minutes on first run..."
echo ""

# Start services
$COMPOSE_CMD up --build -d

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! All services are starting..."
    echo ""
    echo "⏳ Waiting for services to be ready (30 seconds)..."
    sleep 30
    
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "🎉 Connect on Time is LIVE!"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "🌐 Frontend:  http://localhost"
    echo "🔌 Backend:   http://localhost:3000/health"
    echo "🗄️  Database:  localhost:3306"
    echo ""
    echo "👤 Admin Login:"
    echo "   Email:    admin@connectontime.com"
    echo "   Password: admin123"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "📋 Useful Commands:"
    echo "   View logs:  $COMPOSE_CMD logs -f"
    echo "   Stop:       $COMPOSE_CMD down"
    echo "   Restart:    $COMPOSE_CMD restart"
    echo ""
    
    # Open browser automatically (optional)
    if command -v xdg-open &> /dev/null; then
        xdg-open http://localhost &> /dev/null &
    elif command -v open &> /dev/null; then
        open http://localhost &> /dev/null &
    fi
    
else
    echo ""
    echo "❌ Failed to start services"
    echo "📋 Check logs with: $COMPOSE_CMD logs"
    exit 1
fi
