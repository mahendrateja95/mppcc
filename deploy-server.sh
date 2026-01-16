#!/bin/bash

# Server Deployment Script for MPPCC Frontend
# This script deploys the application on server 161.97.155.89:6000

set -e

echo "🚀 Starting server deployment of MPPCC Frontend..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Set environment variables for server deployment
export DOCKER_PORT=5006
export SERVER_HOST=161.97.155.89
export REACT_APP_ENVIRONMENT=production
export REACT_APP_ENABLE_VISUAL_EDITS=false
export REACT_APP_API_URL=""

echo "📋 Configuration:"
echo "   - Host: $SERVER_HOST"
echo "   - Port: $DOCKER_PORT"
echo "   - Environment: $REACT_APP_ENVIRONMENT"

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker-compose down --remove-orphans 2>/dev/null || true

# Clean up old images to save space
echo "🧹 Cleaning up old Docker images..."
docker system prune -f

# Build and start the application
echo "🔨 Building and starting the application..."
docker-compose up --build -d

# Wait for the application to be ready
echo "⏳ Waiting for application to be ready..."
sleep 15

# Check if the application is running
if curl -f http://localhost:$DOCKER_PORT/health > /dev/null 2>&1; then
    echo "✅ Application is running successfully!"
    echo "🌐 Access your application at: http://$SERVER_HOST:$DOCKER_PORT"
    echo "📊 Health check: http://$SERVER_HOST:$DOCKER_PORT/health"
    
    # Test external access
    echo "🔍 Testing external access..."
    if curl -f http://$SERVER_HOST:$DOCKER_PORT/health > /dev/null 2>&1; then
        echo "✅ External access confirmed!"
    else
        echo "⚠️  External access test failed. Please check firewall settings."
        echo "   Make sure port $DOCKER_PORT is open on the server."
    fi
else
    echo "❌ Application failed to start. Checking logs..."
    docker-compose logs
    exit 1
fi

echo "🎉 Server deployment completed successfully!"
echo ""
echo "📝 Useful commands:"
echo "   - View logs: docker-compose logs -f"
echo "   - Stop application: docker-compose down"
echo "   - Restart: docker-compose restart"
echo "   - Check status: docker-compose ps"
echo ""
echo "🔧 Firewall configuration (if needed):"
echo "   - Ubuntu/Debian: sudo ufw allow $DOCKER_PORT"
echo "   - CentOS/RHEL: sudo firewall-cmd --permanent --add-port=$DOCKER_PORT/tcp && sudo firewall-cmd --reload"
