# Task Management DevOps App

A full-stack task management application built to demonstrate DevOps concepts and Git workflows.

## 🚀 Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Styling**: Vanilla CSS with modern design system

## 📋 Features

- ✅ Create, read, update, and delete tasks
- 🎨 Modern UI with dark mode and glassmorphism
- 🏷️ Task prioritization (Low, Medium, High)
- 📊 Task status tracking (Todo, In Progress, Done)
- 📅 Due date management
- 🔍 Filter and sort tasks
- 📱 Fully responsive design

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB connection string
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔄 Git Workflow Demonstrations

This project demonstrates essential Git workflows for DevOps:

### 1. Feature Branch Workflow
```bash
# Create a new feature branch
git checkout -b feature/task-filtering

# Make changes and commit
git add .
git commit -m "feat: add task filtering by status"

# Switch back to main
git checkout main
```

### 2. Merging Branches
```bash
# Merge feature branch into main
git checkout main
git merge feature/task-filtering

# Delete merged branch
git branch -d feature/task-filtering
```

### 3. Rebasing for Clean History
```bash
# Update feature branch with latest main changes
git checkout feature/new-feature
git rebase main

# If conflicts occur, resolve them and continue
git add .
git rebase --continue
```

### 4. Stashing Changes
```bash
# Save work in progress without committing
git stash save "WIP: working on task editing"

# Switch to another branch to fix urgent bug
git checkout main
git checkout -b hotfix/urgent-bug

# Return and restore stashed changes
git checkout feature/task-editing
git stash pop
```

### 5. Tagging Releases
```bash
# Create annotated tag for version release
git tag -a v1.0.0 -m "Release version 1.0.0 - Initial release"

# List all tags
git tag

# Push tags to remote
git push origin v1.0.0
```

## 📡 API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a specific task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## 🎯 DevOps Best Practices Demonstrated

1. **Branching Strategy**: Feature branches for new development
2. **Commit Messages**: Semantic commit messages (feat, fix, docs, etc.)
3. **Version Control**: Proper use of tags for releases
4. **Code Organization**: Separation of concerns (frontend/backend)
5. **Environment Management**: .env files for configuration
6. **Documentation**: Comprehensive README with setup instructions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is created for educational purposes to demonstrate DevOps workflows.

## 🎓 Learning Resources

- [Git Branching Strategies](https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows)
- [Semantic Versioning](https://semver.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)
