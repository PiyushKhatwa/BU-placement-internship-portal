# BU Placement & Internship Portal

A full-stack MERN (MongoDB, Express, React, Node.js) application with microservices architecture for managing internships and placements at Bennett University.

## 🎯 Features

### Student Features
- Browse and search internship/placement opportunities
- Apply for positions with cover letters
- Track application status (applied, shortlisted, accepted, rejected)
- Manage profile with resume upload
- Real-time notifications

### Company Features
- Post internship and placement opportunities
- Manage job postings
- Review and manage applications
- Update application statuses
- Company profile management

### Admin Features
- Approve/reject company registrations
- Approve/reject internship postings
- Manage users (students and companies)
- View analytics and statistics
- Monitor platform activity

## 🏗️ Architecture

### Microservices
1. **Auth Service** (Port 4000) - Authentication & JWT management
2. **User Service** (Port 4001) - Student & company profiles
3. **Internship Service** (Port 4002) - Internship/placement CRUD
4. **Application Service** (Port 4003) - Application tracking
5. **Admin Service** (Port 4004) - Admin operations & analytics
6. **Notification Service** (Port 4005) - Email & notifications
7. **Nginx Gateway** (Port 80) - API routing & frontend serving

### Tech Stack
- **Frontend**: React 18, React Router, Bootstrap 5, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT (Access + Refresh tokens)
- **Containerization**: Docker & Docker Compose
- **Gateway**: Nginx

## 📁 Project Structure

```
bu-placement-portal/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # Auth context
│   │   ├── pages/           # Page components
│   │   └── utils/           # API utilities
│   ├── Dockerfile
│   └── package.json
├── services/
│   ├── auth/                # Auth microservice
│   ├── user/                # User microservice
│   ├── internship/          # Internship microservice
│   ├── application/         # Application microservice
│   ├── admin/               # Admin microservice
│   └── notification/        # Notification microservice
├── nginx/
│   └── nginx.conf           # Nginx configuration
├── docker-compose.yml       # Docker orchestration
├── .env                     # Environment variables
├── .gitignore
└── README.md
```

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd bu-placement-portal
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and update with your MongoDB Atlas credentials:

```bash
cp .env.example .env
```

Edit `.env` file:
```env
# Replace <PK@#9664241936> with your actual MongoDB password
MONGO_URI_AUTH=mongodb+srv://PiyushKhatwa:<PK@#9664241936>@cluster0piyush.k6zcgog.mongodb.net/authdb?retryWrites=true&w=majority
MONGO_URI_USER=mongodb+srv://PiyushKhatwa:<PK@#9664241936>@cluster0piyush.k6zcgog.mongodb.net/userdb?retryWrites=true&w=majority
# ... update all MongoDB URIs
```

### 3. Run with Docker Compose

**Build and start all services:**
```bash
docker-compose up --build
```

**Run in detached mode:**
```bash
docker-compose up -d --build
```

**View logs:**
```bash
docker-compose logs -f
```

**Stop services:**
```bash
docker-compose down
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:80
- **Auth Service**: http://localhost:4000/health
- **User Service**: http://localhost:4001/health
- **Internship Service**: http://localhost:4002/health
- **Application Service**: http://localhost:4003/health
- **Admin Service**: http://localhost:4004/health
- **Notification Service**: http://localhost:4005/health

## 🔑 Default Test Accounts

### Admin Account
```
Email: admin@bennett.edu.in
Password: admin123
```

### Student Account
```
Email: student@bennett.edu.in
Password: student123
```

### Company Account
```
Email: company@tech.com
Password: company123
```

## 📡 API Endpoints

### Auth Service (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - User login
- `POST /refresh` - Refresh access token
- `POST /logout` - Logout user
- `GET /verify` - Verify token

### User Service (`/api/users`)
- `GET /profile` - Get current user profile
- `PUT /profile/student` - Update student profile
- `PUT /profile/company` - Update company profile
- `GET /students` - Get all students (admin/company)
- `GET /companies` - Get all companies (admin)

### Internship Service (`/api/internships`)
- `GET /internships` - Get all internships (with filters)
- `GET /internships/:id` - Get single internship
- `POST /internships` - Create internship (company)
- `PUT /internships/:id` - Update internship (company)
- `DELETE /internships/:id` - Delete internship (company)
- `GET /internships/featured` - Get featured internships

### Application Service (`/api/applications`)
- `POST /applications` - Apply for internship (student)
- `GET /applications/student/my` - Get student's applications
- `GET /applications/company/my` - Get company's applications
- `GET /applications/:id` - Get single application
- `PATCH /applications/:id/status` - Update status (company)
- `PATCH /applications/:id/withdraw` - Withdraw application (student)
- `GET /applications/stats` - Get application statistics

### Admin Service (`/api/admin`)
- `GET /analytics/dashboard` - Get dashboard analytics
- `GET /approvals/pending` - Get pending approvals
- `PATCH /companies/:userId/approve` - Approve company
- `PATCH /internships/:internshipId/approve` - Approve internship
- `GET /users` - Get all users
- `PATCH /users/:userId/status` - Update user status

### Notification Service (`/api/notifications`)
- `GET /notifications` - Get user notifications
- `POST /notifications` - Create notification
- `PATCH /notifications/:id/read` - Mark as read
- `PATCH /notifications/read-all` - Mark all as read
- `DELETE /notifications/:id` - Delete notification

## 🛠️ Development

### Run Services Individually

**Backend Service:**
```bash
cd services/auth
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Docker Commands

**Rebuild specific service:**
```bash
docker-compose up --build auth
```

**View service logs:**
```bash
docker-compose logs -f auth
```

**Execute command in container:**
```bash
docker-compose exec auth sh
```

**Remove all containers and volumes:**
```bash
docker-compose down -v
```

## 🔐 Security Features

- JWT-based authentication with access & refresh tokens
- Role-based access control (student, company, admin)
- Password hashing with bcrypt
- Token expiration and refresh mechanism
- Protected API routes
- Company approval workflow

## 🌟 Key Highlights

✅ **Production-Ready** - Dockerized microservices architecture
✅ **Scalable** - Independent services with separate databases
✅ **Secure** - JWT authentication with role-based access
✅ **Modern UI** - React with Bootstrap 5
✅ **RESTful APIs** - Well-structured API endpoints
✅ **Database** - MongoDB Atlas cloud database
✅ **Gateway** - Nginx reverse proxy for routing
✅ **File Uploads** - Resume and logo upload support

## 📝 Environment Variables

Key environment variables in `.env`:

```env
NODE_ENV=development

# Service Ports
PORT_AUTH=4000
PORT_USER=4001
PORT_INTERNSHIP=4002
PORT_APPLICATION=4003
PORT_ADMIN=4004
PORT_NOTIFICATION=4005

# MongoDB Atlas URIs (update with your credentials)
MONGO_URI_AUTH=mongodb+srv://...
MONGO_URI_USER=mongodb+srv://...
# ... other database URIs

# JWT Secrets
JWT_SECRET=your_secret_key
REFRESH_TOKEN_SECRET=your_refresh_secret
JWT_EXPIRE=1h
REFRESH_TOKEN_EXPIRE=7d

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB Atlas IP whitelist includes your IP (0.0.0.0/0 for development)
- Verify credentials in `.env` file
- Check database user permissions

### Docker Issues
- Clear Docker cache: `docker system prune -a`
- Rebuild without cache: `docker-compose build --no-cache`
- Check Docker logs: `docker-compose logs`

### Port Conflicts
- Ensure ports 80, 3000, 4000-4005 are available
- Stop conflicting services or modify ports in `docker-compose.yml`

## 📚 Future Enhancements

- [ ] Job recommendation system based on student profile
- [ ] Resume parser for automatic skill extraction
- [ ] Real-time chat between students and companies
- [ ] Advanced analytics dashboard with charts
- [ ] Email notifications for application updates
- [ ] Payment integration for premium features
- [ ] Mobile app (React Native)

## 👥 Contributors

- **BU Placement Team**

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🙏 Acknowledgments

- Bennett University
- MERN Stack Community
- Docker & Nginx documentation

---

**Made with ❤️ for Bennett University Students**

For any queries, contact: placement@bennett.edu.in
#   B U - p l a c e m e n t - i n t e r n s h i p - p o r t a l  
 