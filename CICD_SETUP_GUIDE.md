# CI/CD Pipeline Setup Guide

Complete step-by-step guide to set up CI/CD for your Task Manager application using GitHub Actions, Docker, and AWS EC2.

## 📋 Prerequisites

- GitHub account with your repository
- Docker Hub account
- AWS account with EC2 instance
- Your application code pushed to GitHub

---

## 🚀 Step-by-Step Setup

### **Step 1: Prepare Your EC2 Instance**

#### 1.1 Launch EC2 Instance
1. Log in to AWS Console
2. Navigate to EC2 → Launch Instance
3. Choose: **Ubuntu 22.04 LTS** or **Amazon Linux 2023**
4. Instance type: **t2.small** or larger (recommended)
5. Create or select a key pair (.pem file) - **SAVE THIS FILE!**
6. Security Group settings:
   - SSH (port 22) - Your IP
   - HTTP (port 80) - 0.0.0.0/0
   - Custom TCP (port 5000) - 0.0.0.0/0
7. Launch the instance
8. Note: Use `ubuntu` for Ubuntu, `ec2-user` for Amazon Linux

#### 1.2 Connect to EC2 and Run Setup
```bash
# Connect to your EC2 instance
ssh -i your-key.pem ubuntu@your-ec2-public-ip

# Upload and run the setup script
# From your local machine:
scp -i your-key.pem setup_ec2.sh ubuntu@your-ec2-public-ip:~
ssh -i your-key.pem ubuntu@your-ec2-public-ip

# On EC2, run:
chmod +x setup_ec2.sh
./setup_ec2.sh

# Logout and login again for docker permissions
exit
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

#### 1.3 Verify Docker Installation
```bash
docker --version
docker-compose --version
```

---

### **Step 2: Set Up Docker Hub**

#### 2.1 Create Docker Hub Account
1. Go to https://hub.docker.com
2. Sign up or log in
3. Note your Docker Hub username

#### 2.2 Create Access Token
1. Click your profile → Account Settings
2. Security → Access Tokens
3. Click "New Access Token"
4. Name: `github-actions`
5. **Copy and save the token** - you won't see it again!

---

### **Step 3: Configure GitHub Secrets**

#### 3.1 Add Secrets to GitHub Repository
1. Go to your GitHub repository
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"

Add these secrets:

| Secret Name | Value | Example |
|-------------|-------|---------|
| `DOCKER_USERNAME` | Your Docker Hub username | `johndoe` |
| `DOCKER_PASSWORD` | Your Docker Hub access token | `dckr_pat_xxxxx...` |
| `HOST_DNS` | Your EC2 public IP or DNS | `13.127.36.6` |
| `USERNAME` | EC2 username (ubuntu for Ubuntu, ec2-user for Amazon Linux) | `ec2-user` |
| `EC2_SSH_KEY` | Your private key content | Copy entire .pem file content |
| `MONGODB_URI` | Your MongoDB connection string | `mongodb+srv://...` |

#### 3.2 How to Add EC2_SSH_KEY
1. Open your `.pem` file in a text editor
2. Copy **ALL content** including:
   ```
   -----BEGIN RSA PRIVATE KEY-----
   ... (all the content)
   -----END RSA PRIVATE KEY-----
   ```
3. Paste into GitHub secret `EC2_SSH_KEY`

---

### **Step 4: Prepare Files on EC2**

```bash
# On your EC2 instance
mkdir -p ~/app
cd ~/app

# Create .env file
nano .env
```

Add to `.env`:
```env
DOCKER_USERNAME=your-dockerhub-username
MONGODB_URI=your-mongodb-connection-string
PORT=5000
NODE_ENV=production
```

Save and exit (Ctrl+X, Y, Enter)

---

### **Step 5: Test Local Deployment (Optional)**

```bash
# From your local project directory
docker-compose -f docker-compose.prod.yml up -d
```

---

### **Step 6: Push to GitHub and Deploy**

#### 6.1 Commit and Push
```bash
# In your project directory
git add .
git commit -m "Add CI/CD pipeline"
git push origin main
```

#### 6.2 Monitor Deployment
1. Go to GitHub repository
2. Click "Actions" tab
3. You'll see your workflow running
4. Click on it to see detailed logs

#### 6.3 Workflow Steps
The pipeline will:
1. ✅ Build backend Docker image
2. ✅ Build frontend Docker image
3. ✅ Push images to Docker Hub
4. ✅ Deploy to EC2
5. ✅ Run health checks

---

### **Step 7: Verify Deployment**

#### 7.1 Check Application
```bash
# On EC2
docker ps
```

You should see two containers running:
- `backend` (port 5000)
- `frontend` (port 80)

#### 7.2 Access Your Application
- **Frontend**: `http://your-ec2-ip`
- **Backend API**: `http://your-ec2-ip:5000`

#### 7.3 View Logs
```bash
# Check all logs
docker-compose -f ~/app/docker-compose.prod.yml logs

# Check specific service
docker-compose -f ~/app/docker-compose.prod.yml logs backend
docker-compose -f ~/app/docker-compose.prod.yml logs frontend
```

---

## 🔄 Workflow Behavior

### Automatic Deployment
- Pushes to `main` or `master` branch trigger deployment
- Pull requests build images but don't deploy

### Manual Deployment
1. Go to Actions tab
2. Select "CI/CD Pipeline"
3. Click "Run workflow"

---

## 🛠️ Troubleshooting

### Issue 1: Workflow Fails at SSH Connection
**Solution:**
- Verify `EC2_SSH_KEY` contains complete private key
- Check EC2 security group allows SSH from GitHub IPs
- Verify `HOST_DNS` is correct

### Issue 2: Docker Build Fails
**Solution:**
- Check Dockerfile syntax
- Verify all dependencies in package.json
- Check build logs in GitHub Actions

### Issue 3: Containers Not Starting
**Solution:**
```bash
# On EC2
docker logs <container-name>
docker-compose -f ~/app/docker-compose.prod.yml logs
```

### Issue 4: Permission Denied on EC2
**Solution:**
```bash
# Add user to docker group
sudo usermod -aG docker $USER
# Logout and login again
exit
```

### Issue 5: Port Already in Use
**Solution:**
```bash
# Stop existing containers
docker stop $(docker ps -aq)
# Or restart specific container
docker restart <container-name>
```

---

## 🔒 Security Best Practices

1. **Never commit secrets** to Git
2. Use `.env` files (git-ignored)
3. Rotate access tokens regularly
4. Limit EC2 security group to specific IPs when possible
5. Use AWS IAM roles for better security
6. Enable HTTPS with SSL/TLS certificates (use Let's Encrypt)

---

## 📦 Manual Deployment Script

If needed, you can deploy manually on EC2:

```bash
# On EC2
cd ~/app
chmod +x deploy.sh
./deploy.sh
```

---

## 🎯 Common Commands

### On EC2
```bash
# View running containers
docker ps

# Stop all containers
docker-compose -f ~/app/docker-compose.prod.yml down

# Start containers
docker-compose -f ~/app/docker-compose.prod.yml up -d

# View logs
docker-compose -f ~/app/docker-compose.prod.yml logs -f

# Restart specific service
docker-compose -f ~/app/docker-compose.prod.yml restart backend

# Clean up old images
docker image prune -a

# Check disk space
df -h
docker system df
```

### Local Testing
```bash
# Build images locally
docker build -t taskmanager-backend ./backend
docker build -t taskmanager-frontend ./frontend

# Run locally
docker-compose up -d

# Stop local containers
docker-compose down
```

---

## 📊 Monitoring

### Check Application Health
```bash
# Backend health
curl http://your-ec2-ip:5000/health

# Frontend
curl http://your-ec2-ip
```

### Monitor Resources
```bash
# Container stats
docker stats

# System resources
htop
```

---

## 🚀 Next Steps

1. **Set up HTTPS**: Use Nginx + Let's Encrypt
2. **Add monitoring**: Use CloudWatch or Prometheus
3. **Database backups**: Automate MongoDB backups
4. **Scaling**: Use load balancer for multiple instances
5. **Testing**: Add automated tests to pipeline
6. **Notifications**: Add Slack/Discord notifications for deployments

---

## 📞 Support

If you encounter issues:
1. Check GitHub Actions logs
2. Check EC2 container logs
3. Verify all secrets are correctly set
4. Ensure EC2 security groups are properly configured

---

## ✅ Success Checklist

- [ ] EC2 instance running with Docker installed
- [ ] GitHub secrets configured
- [ ] Docker Hub account set up
- [ ] `.env` file created on EC2
- [ ] Code pushed to GitHub
- [ ] Workflow completed successfully
- [ ] Containers running on EC2
- [ ] Application accessible via browser

---

**Congratulations! Your CI/CD pipeline is now set up! 🎉**

Every push to `main`/`master` will automatically:
1. Build Docker images
2. Push to Docker Hub
3. Deploy to EC2
4. Run health checks
