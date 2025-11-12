# Quick Setup Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Update MongoDB Credentials

Edit `.env` file and replace `<PK@#9664241936>` with your actual MongoDB Atlas password:

```env
MONGO_URI_AUTH=mongodb+srv://PiyushKhatwa:YOUR_PASSWORD@cluster0piyush.k6zcgog.mongodb.net/authdb?retryWrites=true&w=majority
MONGO_URI_USER=mongodb+srv://PiyushKhatwa:YOUR_PASSWORD@cluster0piyush.k6zcgog.mongodb.net/userdb?retryWrites=true&w=majority
MONGO_URI_INTERNSHIP=mongodb+srv://PiyushKhatwa:YOUR_PASSWORD@cluster0piyush.k6zcgog.mongodb.net/internshipdb?retryWrites=true&w=majority
MONGO_URI_APPLICATION=mongodb+srv://PiyushKhatwa:YOUR_PASSWORD@cluster0piyush.k6zcgog.mongodb.net/applicationdb?retryWrites=true&w=majority
MONGO_URI_ADMIN=mongodb+srv://PiyushKhatwa:YOUR_PASSWORD@cluster0piyush.k6zcgog.mongodb.net/admindb?retryWrites=true&w=majority
MONGO_URI_NOTIFICATION=mongodb+srv://PiyushKhatwa:YOUR_PASSWORD@cluster0piyush.k6zcgog.mongodb.net/notificationdb?retryWrites=true&w=majority
```

### Step 2: Build and Run with Docker

```bash
docker-compose up --build
```

This will:
- Build all 6 microservices
- Build the React frontend
- Set up Nginx gateway
- Connect to MongoDB Atlas
- Start all services

### Step 3: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## 🧪 Testing the Application

### Create Admin Account First

Since there's no admin by default, you need to:

1. **Option A: Via MongoDB Atlas**
   - Go to MongoDB Atlas
   - Navigate to the `authdb` database
   - Find the `users` collection
   - Create a user with `role: "admin"`

2. **Option B: Register and Manually Update**
   - Register as a student at http://localhost:3000/signup
   - Go to MongoDB Atlas
   - Find your user in `authdb.users`
   - Change `role` from `"student"` to `"admin"`

### Test User Flows

1. **Student Flow**
   - Register as student
   - Complete profile
   - Browse internships
   - Apply for opportunities
   - Track applications

2. **Company Flow**
   - Register as company (requires admin approval)
   - Complete company profile
   - Post internship/placement
   - Review applications
   - Update application status

3. **Admin Flow**
   - Login as admin
   - Approve companies
   - Approve internship postings
   - Manage users
   - View analytics

## 📝 Important URLs

- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:80
- **Auth API**: http://localhost:4000
- **User API**: http://localhost:4001
- **Internship API**: http://localhost:4002
- **Application API**: http://localhost:4003
- **Admin API**: http://localhost:4004
- **Notification API**: http://localhost:4005

## 🔍 Verify Services are Running

```bash
# Check all containers
docker-compose ps

# Check Auth service health
curl http://localhost:4000/health

# Check User service health
curl http://localhost:4001/health

# Check all services
curl http://localhost:4000/health && \
curl http://localhost:4001/health && \
curl http://localhost:4002/health && \
curl http://localhost:4003/health && \
curl http://localhost:4004/health && \
curl http://localhost:4005/health
```

## 🛠️ Development Commands

```bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Stop all services
docker-compose down

# Rebuild all services
docker-compose up --build

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f auth

# Restart a service
docker-compose restart auth

# Remove everything (including volumes)
docker-compose down -v
```

## 🐛 Common Issues & Solutions

### Issue: MongoDB Connection Failed
**Solution**: 
- Check if MongoDB Atlas IP whitelist includes 0.0.0.0/0
- Verify password in `.env` is correct
- Ensure database user has read/write permissions

### Issue: Port Already in Use
**Solution**:
```bash
# Windows - Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F

# Or change port in docker-compose.yml
```

### Issue: Container Won't Start
**Solution**:
```bash
# View detailed logs
docker-compose logs <service-name>

# Rebuild without cache
docker-compose build --no-cache <service-name>
```

### Issue: Cannot Access Frontend
**Solution**:
- Wait 1-2 minutes for all services to fully start
- Check if all containers are running: `docker-compose ps`
- Try accessing directly: http://localhost:3000

## 📦 Manual Installation (Without Docker)

If you prefer not to use Docker:

### Backend Services

```bash
# Auth Service
cd services/auth
npm install
npm start

# User Service
cd services/user
npm install
npm start

# Repeat for other services...
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

**Note**: You'll need to update API endpoints in frontend to point to individual service ports.

## 🔑 API Testing with Postman/curl

### Register User
```bash
curl -X POST http://localhost:4000/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@bennett.edu.in",
    "password": "student123",
    "role": "student"
  }'
```

### Login
```bash
curl -X POST http://localhost:4000/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@bennett.edu.in",
    "password": "student123"
  }'
```

### Get Internships (with token)
```bash
curl http://localhost:4002/internships \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 📊 Project Statistics

- **Total Services**: 6 microservices + 1 frontend
- **Total Files**: 80+ files
- **Total Routes**: 40+ API endpoints
- **Database Collections**: 6 separate MongoDB databases
- **Authentication**: JWT with refresh tokens
- **Role-Based Access**: 3 roles (student, company, admin)

## 🎓 Learning Resources

- [Docker Documentation](https://docs.docker.com/)
- [MongoDB Atlas Guide](https://docs.atlas.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)

## 💡 Next Steps

1. Customize the UI with your branding
2. Add more features (chat, analytics, etc.)
3. Set up CI/CD pipeline
4. Deploy to cloud (AWS, Azure, Heroku)
5. Add monitoring and logging
6. Implement comprehensive testing

---

**Happy Coding! 🚀**
