# MPPCC Frontend - Docker Deployment Guide

This guide provides instructions for deploying the Madhya Pradesh Pollution Control Board frontend application using Docker.

## 🚀 Quick Start

### For Local Development (localhost:6000)
```bash
./deploy-local.sh
```

### For Server Deployment (161.97.155.89:6000)
```bash
./deploy-server.sh
```

## 📋 Prerequisites

- Docker installed and running
- Docker Compose installed
- Port 6000 available
- For server deployment: Firewall configured to allow port 6000

## 🏗️ Architecture

The deployment uses:
- **Multi-stage Docker build** for optimized production images
- **Nginx** as the web server for serving static files
- **Health checks** for monitoring application status
- **Environment-specific configuration** for dual environment support

## 📁 Files Overview

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage build configuration |
| `docker-compose.yml` | Container orchestration |
| `nginx.conf` | Nginx web server configuration |
| `docker-entrypoint.sh` | Environment variable injection |
| `deploy-local.sh` | Local deployment script |
| `deploy-server.sh` | Server deployment script |

## 🔧 Manual Deployment

### 1. Build the Docker Image
```bash
docker build -t mppcc-frontend .
```

### 2. Run with Docker Compose
```bash
# For local development
DOCKER_PORT=6000 DOCKER_HOST=localhost docker-compose up -d

# For server deployment
DOCKER_PORT=6000 DOCKER_HOST=161.97.155.89 docker-compose up -d
```

### 3. Verify Deployment
```bash
# Check container status
docker-compose ps

# View logs
docker-compose logs -f

# Test health endpoint
curl http://localhost:6000/health
```

## 🌐 Access Points

### Local Development
- **Application**: http://localhost:6000
- **Health Check**: http://localhost:6000/health

### Server Deployment
- **Application**: http://161.97.155.89:6000
- **Health Check**: http://161.97.155.89:6000/health

## 🔒 Firewall Configuration

### Ubuntu/Debian
```bash
sudo ufw allow 6000
sudo ufw reload
```

### CentOS/RHEL
```bash
sudo firewall-cmd --permanent --add-port=6000/tcp
sudo firewall-cmd --reload
```

## 🛠️ Useful Commands

### Container Management
```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# Restart services
docker-compose restart

# View logs
docker-compose logs -f

# Check status
docker-compose ps
```

### Maintenance
```bash
# Clean up unused Docker resources
docker system prune -f

# Remove all containers and images
docker-compose down --rmi all --volumes --remove-orphans

# Rebuild from scratch
docker-compose up --build --force-recreate -d
```

## 🐛 Troubleshooting

### Application Won't Start
1. Check Docker is running: `docker info`
2. Check port availability: `netstat -tulpn | grep 6000`
3. View container logs: `docker-compose logs`

### Can't Access from External IP
1. Verify firewall settings
2. Check if port 6000 is open: `telnet 161.97.155.89 6000`
3. Ensure Docker is binding to all interfaces

### Build Failures
1. Check if all files are present
2. Verify Node.js version compatibility
3. Clear Docker cache: `docker builder prune -a`

## 📊 Monitoring

### Health Check
The application includes a built-in health check endpoint at `/health` that returns:
- Status: 200 OK when healthy
- Response: "healthy"

### Logs
Application logs are available through Docker Compose:
```bash
docker-compose logs -f mppcc-frontend
```

## 🔄 Updates and Maintenance

### Updating the Application
1. Pull latest code changes
2. Run the appropriate deployment script:
   ```bash
   ./deploy-local.sh    # For local
   ./deploy-server.sh   # For server
   ```

### Backup and Restore
Since this is a frontend-only application with no database, backups mainly involve:
- Source code (already in version control)
- Docker images (can be rebuilt)
- Configuration files (included in repository)

## 🚨 Production Considerations

1. **SSL/TLS**: Consider adding HTTPS with Let's Encrypt or a reverse proxy
2. **CDN**: Use a CDN for better performance and caching
3. **Monitoring**: Implement proper monitoring and alerting
4. **Backup**: Regular backups of configuration and any user data
5. **Security**: Regular security updates for base images and dependencies

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Docker and container logs
3. Verify all prerequisites are met
4. Check firewall and network configuration
