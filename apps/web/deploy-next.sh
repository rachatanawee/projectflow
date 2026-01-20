#!/bin/bash

# Deploy .next Directory Script
# Copy .next from local to remote server for fast deployment

set -e

# Configuration
REMOTE_HOST="192.168.11.80"
REMOTE_USER="administrator"  # ใช้ user ที่มีสิทธิ์จริง (จาก ls -al)
REMOTE_PATH="/share/crm-prediction/.next"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🚀 Deploy .next Directory${NC}"
echo "=========================="

# Check if .next directory exists
if [ ! -d ".next" ]; then
    echo -e "${RED}❌ .next directory not found. Run 'npm run build' first.${NC}"
    exit 1
fi

# Check if BUILD_ID exists (verify it's a valid build)
if [ ! -f ".next/BUILD_ID" ]; then
    echo -e "${RED}❌ .next/BUILD_ID not found. Invalid build directory.${NC}"
    exit 1
fi

# Check if public directory exists
if [ ! -d "public" ]; then
    echo -e "${YELLOW}⚠️  public directory not found. Static assets may be missing.${NC}"
fi

echo -e "${YELLOW}📦 Preparing to copy .next directory...${NC}"
echo "  Local: $(pwd)/.next/"
echo "  Remote: $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/"
echo ""

# Show .next directory size
NEXT_SIZE=$(du -sh .next | cut -f1)
echo -e "${BLUE}📊 .next directory size: $NEXT_SIZE${NC}"
echo ""

# Confirm before proceeding
read -p "Continue with deployment? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}❌ Deployment cancelled${NC}"
    exit 0
fi

echo -e "${GREEN}🔄 Preparing remote server...${NC}"

# Stop running container if it exists (to release file locks)
ssh $REMOTE_USER@$REMOTE_HOST "
    echo 'Checking for running containers...'
    if sudo docker ps | grep -q crm-prediction; then
        echo 'Stopping running container...'
        sudo docker stop crm-prediction-production || true
        sudo docker rm crm-prediction-production || true
        echo 'Container stopped'
    else
        echo 'No running container found'
    fi
"

# Create directory and set permissions on remote server first
ssh $REMOTE_USER@$REMOTE_HOST "
    echo 'Current user: '\$(whoami)
    echo 'Creating directories...'
    sudo mkdir -p $REMOTE_PATH
    sudo mkdir -p /share/crm-prediction/public
    sudo mkdir -p /share/crm-prediction/data
    sudo mkdir -p /share/crm-prediction/logs
    echo 'Current ownership of /share/crm-prediction:'
    ls -ld /share/crm-prediction
    echo 'Setting permissions on /share/crm-prediction...'
    sudo chown -R $REMOTE_USER:$REMOTE_USER /share/crm-prediction
    # Give administrator group write permissions
    sudo chmod -R 775 /share/crm-prediction
    # Add administrator to the same group if needed
    sudo usermod -a -G $REMOTE_USER administrator 2>/dev/null || true
    echo 'Verifying permissions...'
    ls -la /share/crm-prediction/
    echo 'Directories ready'
"

echo -e "${GREEN}🔄 Starting rsync transfer...${NC}"

# Add a small delay to ensure permissions are set
sleep 1

# Verify remote directory permissions before rsync
ssh $REMOTE_USER@$REMOTE_HOST "
    echo 'Final permission check:'
    ls -la $REMOTE_PATH | head -3
    whoami
" || echo "Permission check failed, but continuing..."

# Use rsync to copy .next directory
rsync -avz --progress --delete \
    .next/ \
    $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ .next directory copied successfully!${NC}"
else
    echo -e "${RED}❌ Failed to copy .next directory${NC}"
    exit 1
fi

# Copy public directory if it exists
if [ -d "public" ]; then
    echo -e "${GREEN}🔄 Copying public directory...${NC}"

    PUBLIC_SIZE=$(du -sh public | cut -f1)
    echo -e "${BLUE}📊 public directory size: $PUBLIC_SIZE${NC}"

    rsync -avz --progress --delete \
        public/ \
        $REMOTE_USER@$REMOTE_HOST:/share/crm-prediction/public/

    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ public directory copied successfully!${NC}"
    else
        echo -e "${RED}❌ Failed to copy public directory${NC}"
        exit 1
    fi
else
    echo -e "${YELLOW}⚠️  Skipping public directory (not found locally)${NC}"
fi

echo ""
echo -e "${YELLOW}🔧 Setting permissions on remote server...${NC}"

# Set permissions on remote server (parent directory)
ssh $REMOTE_USER@$REMOTE_HOST "
    echo 'Setting ownership to 1001:1001 for /share/crm-prediction...'
    sudo chown -R 1001:1001 /share/crm-prediction
    echo 'Permissions set successfully'
"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Remote permissions set successfully!${NC}"
else
    echo -e "${RED}❌ Failed to set remote permissions${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}🎉 .next deployment complete!${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "1. SSH to server: ssh $REMOTE_USER@$REMOTE_HOST"
echo "2. Run deployment: cd /share/crm-prediction && ./deploy.sh"
echo ""
echo -e "${BLUE}Or run remote deployment:${NC}"
echo "./deploy-remote.sh"
