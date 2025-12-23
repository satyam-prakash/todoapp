# Complete EC2 Setup Script for Windows
# This script automates the entire EC2 setup process

param(
    [Parameter(Mandatory=$true)]
    [string]$EC2_IP,
    
    [Parameter(Mandatory=$true)]
    [string]$PEM_FILE_PATH,
    
    [Parameter(Mandatory=$true)]
    [string]$DOCKER_USERNAME,
    
    [Parameter(Mandatory=$true)]
    [string]$MONGODB_URI
)

$ErrorActionPreference = "Stop"

Write-Host "🚀 Starting Complete EC2 Setup..." -ForegroundColor Green
Write-Host "EC2 IP: $EC2_IP" -ForegroundColor Cyan
Write-Host "PEM File: $PEM_FILE_PATH" -ForegroundColor Cyan

# Step 1: Upload setup script to EC2
Write-Host "`n📤 Step 1: Uploading setup_ec2.sh to EC2..." -ForegroundColor Yellow
scp -o StrictHostKeyChecking=no -i $PEM_FILE_PATH setup_ec2.sh ubuntu@${EC2_IP}:~

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to upload setup_ec2.sh" -ForegroundColor Red
    exit 1
}

# Step 2: Run setup script on EC2
Write-Host "`n🔧 Step 2: Running setup script on EC2..." -ForegroundColor Yellow
ssh -o StrictHostKeyChecking=no -i $PEM_FILE_PATH ubuntu@${EC2_IP} "chmod +x setup_ec2.sh && ./setup_ec2.sh"

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to run setup script" -ForegroundColor Red
    exit 1
}

# Step 3: Create app directory
Write-Host "`n📁 Step 3: Creating app directory..." -ForegroundColor Yellow
ssh -o StrictHostKeyChecking=no -i $PEM_FILE_PATH ubuntu@${EC2_IP} "mkdir -p ~/app"

# Step 4: Upload docker-compose.prod.yml
Write-Host "`n📤 Step 4: Uploading docker-compose.prod.yml..." -ForegroundColor Yellow
scp -o StrictHostKeyChecking=no -i $PEM_FILE_PATH docker-compose.prod.yml ubuntu@${EC2_IP}:~/app/

# Step 5: Create .env file on EC2
Write-Host "`n📝 Step 5: Creating .env file on EC2..." -ForegroundColor Yellow
$envContent = @"
DOCKER_USERNAME=$DOCKER_USERNAME
MONGODB_URI=$MONGODB_URI
PORT=5000
NODE_ENV=production
"@

ssh -o StrictHostKeyChecking=no -i $PEM_FILE_PATH ubuntu@${EC2_IP} "cat > ~/app/.env << 'EOF'
$envContent
EOF"

# Step 6: Upload deploy script
Write-Host "`n📤 Step 6: Uploading deploy.sh..." -ForegroundColor Yellow
scp -o StrictHostKeyChecking=no -i $PEM_FILE_PATH deploy.sh ubuntu@${EC2_IP}:~/app/

# Step 7: Make deploy script executable
Write-Host "`n🔧 Step 7: Setting permissions..." -ForegroundColor Yellow
ssh -o StrictHostKeyChecking=no -i $PEM_FILE_PATH ubuntu@${EC2_IP} "chmod +x ~/app/deploy.sh"

# Step 8: Verify Docker installation
Write-Host "`n✅ Step 8: Verifying Docker installation..." -ForegroundColor Yellow
ssh -o StrictHostKeyChecking=no -i $PEM_FILE_PATH ubuntu@${EC2_IP} "docker --version && docker-compose --version"

Write-Host "`n✅ EC2 Setup Complete!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Push your code to GitHub: git push origin main" -ForegroundColor White
Write-Host "2. GitHub Actions will automatically build and deploy" -ForegroundColor White
Write-Host "3. Access your app at: http://$EC2_IP" -ForegroundColor White
Write-Host "`nOr deploy manually:" -ForegroundColor Cyan
Write-Host "ssh -i $PEM_FILE_PATH ubuntu@$EC2_IP" -ForegroundColor White
Write-Host "cd ~/app && ./deploy.sh" -ForegroundColor White
