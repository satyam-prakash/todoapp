# 🎉 EC2 Setup Complete!

## ✅ What Has Been Completed

### 1. EC2 Instance Configuration
- **IP Address**: 13.127.36.6
- **OS**: Amazon Linux 2023
- **Username**: ec2-user
- **Docker**: Installed ✅
- **Docker Compose**: Installed ✅

### 2. Files Uploaded to EC2
All files are in `/home/ec2-user/app/`:
- ✅ docker-compose.prod.yml
- ✅ deploy.sh (executable)
- ✅ .env.example
- ✅ .env (created, needs configuration)

---

## 🔧 Next Steps to Complete

### Step 1: Update GitHub Secrets
Go to your GitHub repository → Settings → Secrets and variables → Actions

Make sure you have these secrets configured:

| Secret Name | Your Value |
|-------------|------------|
| `DOCKER_USERNAME` | Your Docker Hub username |
| `DOCKER_PASSWORD` | Your Docker Hub token |
| `HOST_DNS` | `13.127.36.6` |
| `USERNAME` | `ec2-user` |
| `EC2_SSH_KEY` | Full content of todo.pem file |
| `MONGODB_URI` | Your MongoDB connection string |

**Important**: For `EC2_SSH_KEY`, copy the ENTIRE content of your `todo.pem` file including:
```
-----BEGIN RSA PRIVATE KEY-----
... (all lines)
-----END RSA PRIVATE KEY-----
```

### Step 2: Update .env File on EC2 (GitHub Actions will do this automatically)
The GitHub Actions workflow will automatically create the .env file with:
- DOCKER_USERNAME
- MONGODB_URI
- PORT
- NODE_ENV

You don't need to manually edit it!

### Step 3: Push to GitHub to Deploy
```powershell
cd "d:\devops project"
git add .
git commit -m "Setup CI/CD pipeline for Amazon Linux"
git push origin main
```

This will automatically:
1. Build Docker images
2. Push to Docker Hub
3. Deploy to EC2 at 13.127.36.6
4. Start your containers

---

## 🌐 Access Your Application

Once deployed, your application will be available at:
- **Frontend**: http://13.127.36.6
- **Backend API**: http://13.127.36.6:5000

---

## 🔍 Monitor Deployment

1. Go to your GitHub repository
2. Click the **Actions** tab
3. Watch your deployment in real-time
4. See build logs, deployment logs, and health checks

---

## 📱 Useful Commands

### To check status on EC2:
```powershell
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6
docker ps
docker-compose -f ~/app/docker-compose.prod.yml logs
```

### To deploy manually (if needed):
```powershell
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6
cd ~/app
./deploy.sh
```

### To view logs:
```powershell
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6
docker-compose -f ~/app/docker-compose.prod.yml logs -f
```

### To restart containers:
```powershell
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6
docker-compose -f ~/app/docker-compose.prod.yml restart
```

---

## ✅ Pre-flight Checklist

Before pushing to GitHub, verify:
- [ ] GitHub secrets are all configured
- [ ] `USERNAME` secret is set to `ec2-user` (not ubuntu!)
- [ ] `HOST_DNS` is set to `13.127.36.6`
- [ ] `EC2_SSH_KEY` contains the full todo.pem content
- [ ] Docker Hub username and password/token are correct
- [ ] MongoDB connection string is ready
- [ ] Code is committed and ready to push

---

## 🚀 Final Command to Deploy

```powershell
cd "d:\devops project"
git push origin main
```

**That's it!** GitHub Actions will handle the rest automatically! 🎉

---

## 📊 What Happens During Deployment

1. **Build Phase** (~2-3 minutes)
   - Checkout code
   - Build backend Docker image
   - Build frontend Docker image
   - Push images to Docker Hub

2. **Deploy Phase** (~1-2 minutes)
   - Copy files to EC2
   - Create .env file with secrets
   - Pull latest images
   - Stop old containers
   - Start new containers
   - Run health checks

3. **Verification** (~15 seconds)
   - Check if backend is running
   - Check if frontend is running
   - Report status

**Total time**: ~4-6 minutes per deployment

---

## ❓ Troubleshooting

### If deployment fails at SSH step:
- Verify `USERNAME` is `ec2-user`
- Check `EC2_SSH_KEY` has complete key content
- Ensure security group allows SSH from GitHub IPs

### If containers don't start:
```powershell
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6
docker-compose -f ~/app/docker-compose.prod.yml logs
```

### If you see "Permission denied" errors:
```powershell
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6
sudo usermod -aG docker ec2-user
exit
# Login again
```

---

## 🎓 Key Differences: Ubuntu vs Amazon Linux

Your instance is **Amazon Linux 2023**, not Ubuntu:
- Username: `ec2-user` (not `ubuntu`)
- Package manager: `yum` (not `apt`)
- Everything else works the same!

---

## 📞 Quick Support Commands

```powershell
# Connect to EC2
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6

# Check running containers
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6 "docker ps"

# Check container logs
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6 "docker-compose -f ~/app/docker-compose.prod.yml logs --tail=50"

# Restart application
ssh -i "C:\Users\praka\Downloads\todo.pem" ec2-user@13.127.36.6 "cd ~/app && ./deploy.sh"
```

---

**Ready to deploy? Just push to GitHub! 🚀**
