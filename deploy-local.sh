#!/bin/bash

# Local Deployment Script for MPPCC Frontend
# This script deploys the application on localhost:6000

set -e

echo "🚀 Starting local deployment of MPPCC Frontend..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Set environment variables for local deployment
export DOCKER_PORT=5006
export DOCKER_HOST=localhost
export REACT_APP_ENVIRONMENT=development
export REACT_APP_ENABLE_VISUAL_EDITS=false
export REACT_APP_API_URL=""

echo "📋 Configuration:"
echo "   - Host: $DOCKER_HOST"
echo "   - Port: $DOCKER_PORT"
echo "   - Environment: $REACT_APP_ENVIRONMENT"

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker-compose down --remove-orphans 2>/dev/null || true

# Build and start the application
echo "🔨 Building and starting the application..."
docker-compose up --build -d

# Wait for the application to be ready
echo "⏳ Waiting for application to be ready..."
sleep 10

# Check if the application is running
if curl -f http://localhost:$DOCKER_PORT/health > /dev/null 2>&1; then
    echo "✅ Application is running successfully!"
    echo "🌐 Access your application at: http://localhost:$DOCKER_PORT"
    echo "📊 Health check: http://localhost:$DOCKER_PORT/health"
else
    echo "❌ Application failed to start. Checking logs..."
    docker-compose logs
    exit 1
fi

echo "🎉 Local deployment completed successfully!"
echo ""
echo "📝 Useful commands:"
echo "   - View logs: docker-compose logs -f"
echo "   - Stop application: docker-compose down"
echo "   - Restart: docker-compose restart"

