#!/bin/bash

# Remote Deployment Script for CRM Prediction
# รันได้จาก client - จะ SSH ไป server และรัน deploy.sh

set -e

# Configuration - ปรับตาม server จริง
SERVER_HOST="192.168.11.80"  # IP ของ server
SERVER_USER="csidev"         # username ที่มีสิทธิ์รัน Docker (จาก ls -al)
PROJECT_DIR="/share/crm-prediction"  # path ที่มี deploy.sh บน server

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${GREEN}🚀 Remote CRM Prediction Deployment${NC}"
echo "====================================="

# Check arguments
if [ "$1" = "--rebuild" ] || [ "$1" = "-r" ]; then
    DEPLOY_CMD="./deploy.sh --rebuild"
    echo -e "${YELLOW}🔨 Full rebuild requested${NC}"
else
    DEPLOY_CMD="./deploy.sh"
    echo -e "${YELLOW}⚡ Fast redeploy${NC}"
fi

# SSH to server and run deployment
echo "Connecting to server: $SERVER_USER@$SERVER_HOST"
echo "Running: cd $PROJECT_DIR && $DEPLOY_CMD"

ssh $SERVER_USER@$SERVER_HOST "
    cd $PROJECT_DIR
    echo 'Current directory: \$(pwd)'
    echo 'Running deployment...'
    $DEPLOY_CMD
"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Remote deployment successful!${NC}"
    echo "🌐 Application should be running at: http://$SERVER_HOST:3456"
else
    echo -e "${RED}❌ Remote deployment failed${NC}"
    exit 1
fi

echo "====================================="
echo -e "${GREEN}🎉 Done!${NC}"
