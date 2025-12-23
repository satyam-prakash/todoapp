#!/bin/bash

# deploy.sh - Deployment script for EC2
# This script should be run on the EC2 instance

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting deployment...${NC}"

# Navigate to app directory
APP_DIR="${HOME}/app"
cd $APP_DIR

# Check if docker-compose.prod.yml exists
if [ ! -f "docker-compose.prod.yml" ]; then
    echo -e "${RED}Error: docker-compose.prod.yml not found!${NC}"
    exit 1
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}Warning: .env file not found. Creating from .env.example...${NC}"
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo -e "${YELLOW}Please update .env with your configuration${NC}"
    else
        echo -e "${RED}Error: .env.example not found!${NC}"
        exit 1
    fi
fi

# Pull latest images
echo -e "${GREEN}Pulling latest Docker images...${NC}"
docker-compose -f docker-compose.prod.yml pull

# Stop existing containers
echo -e "${YELLOW}Stopping existing containers...${NC}"
docker-compose -f docker-compose.prod.yml down

# Start new containers
echo -e "${GREEN}Starting new containers...${NC}"
docker-compose -f docker-compose.prod.yml up -d

# Wait for containers to start
echo -e "${YELLOW}Waiting for containers to start...${NC}"
sleep 10

# Check container status
echo -e "${GREEN}Checking container status...${NC}"
docker-compose -f docker-compose.prod.yml ps

# Health check
BACKEND_RUNNING=$(docker ps -q -f name=backend | wc -l)
FRONTEND_RUNNING=$(docker ps -q -f name=frontend | wc -l)

if [ $BACKEND_RUNNING -eq 0 ]; then
    echo -e "${RED}❌ Backend container is not running!${NC}"
    docker logs $(docker ps -a -q -f name=backend) --tail 50
    exit 1
fi

if [ $FRONTEND_RUNNING -eq 0 ]; then
    echo -e "${RED}❌ Frontend container is not running!${NC}"
    docker logs $(docker ps -a -q -f name=frontend) --tail 50
    exit 1
fi

# Clean up old images
echo -e "${YELLOW}Cleaning up old Docker images...${NC}"
docker image prune -af --filter "until=24h"

echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo -e "${GREEN}Application is running at:${NC}"
echo -e "  Frontend: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)"
echo -e "  Backend:  http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):5000"
