# Build the Next.js application
bun run build

ssh administrator@192.168.11.80 "pm2 stop crm-prediction"
# Copy the built files to the server using rsync
# 1. เอาไฟล์ Logic (server.js และ dependencies) ไปวาง
rsync -avz ./.next/standalone/ administrator@192.168.11.80:/share/crm-prediction/

# 2. เอาไฟล์ Static (CSS, JS chunks) ไปวางในโฟลเดอร์ .next ของปลายทาง
rsync -avz ./.next/static/ administrator@192.168.11.80:/share/crm-prediction/.next/static/

# 3. เอาไฟล์ Public (รูปภาพ, favicon) ไปวาง
rsync -avz ./public/ administrator@192.168.11.80:/share/crm-prediction/public/

# 4. เอา .env ไปวาง
rsync -avz ./.env.local administrator@192.168.11.80:/share/crm-prediction/.env.local

# 5. Restart the application
ssh administrator@192.168.11.80 "pm2 start crm-prediction"

echo "Deployment completed!"