# 🚀 Connect on Time - Complete Dropshipping Platform

A production-ready, full-stack dropshipping e-commerce platform with modern UI, admin panel, and product import capabilities.

## ✨ Features

### 🛍️ **Customer Features**
- Beautiful dark cyber-themed UI
- Product catalog with search & filtering
- Shopping cart with real-time updates
- Wishlist/favorites
- Responsive mobile design
- Fast checkout process

### 🔐 **Admin Panel**
- Secure login system
- Dashboard with analytics
- Product management (Add/Edit/Delete)
- Order management with status updates
- Import products from 8+ sources:
  - Amazon
  - AliExpress
  - Shopify
  - eBay
  - Walmart
  - Etsy
  - CSV Upload
  - Custom API

### 🏗️ **Technical Features**
- Docker containerized
- MySQL database
- RESTful API
- JWT authentication
- Rate limiting & security
- Auto-scaling ready
- Health checks

---

## 🎯 Quick Start (3 Steps!)

### **Prerequisites**
- Docker Desktop installed ([Download here](https://www.docker.com/products/docker-desktop))
- That's it! No Node.js or other dependencies needed.

### **Step 1: Download Project**
```bash
# Download and extract the project
# Or clone from repository:
git clone https://github.com/your-username/connect-on-time.git
cd connect-on-time
```

### **Step 2: Start Everything**
```bash
# This single command starts everything!
docker-compose up --build
```

Wait 2-3 minutes for:
- ✅ Database to initialize
- ✅ Backend API to start
- ✅ Frontend to build and serve

### **Step 3: Open Your Browser**
```
🌐 Frontend: http://localhost
🔌 Backend API: http://localhost:3000/health
🔐 Admin Login: admin@connectontime.com / admin123
```

**That's it! Your dropshipping platform is live! 🎉**

---

## 📱 How to Use

### **As Customer:**
1. Open http://localhost
2. Browse products
3. Add items to cart
4. Search and filter by category
5. Complete checkout

### **As Admin:**
1. Click "Admin Login"
2. Email: `admin@connectontime.com`
3. Password: `admin123`
4. Access dashboard with:
   - Revenue stats
   - Order management
   - Product management
   - Import products

---

## 🛠️ Common Commands

```bash
# Start everything
docker-compose up -d

# View logs
docker-compose logs -f

# Stop everything
docker-compose down

# Rebuild after code changes
docker-compose up --build

# Stop and remove all data
docker-compose down -v

# View running containers
docker ps

# Access backend container shell
docker exec -it connect-backend sh

# Access database
docker exec -it connect-db mysql -u admin -p
# Password: SecurePassword123!
```

---

## 📂 Project Structure

```
connect-on-time/
├── frontend/                 # React application
│   ├── public/              # Static files
│   ├── src/                 # Source code
│   │   ├── App.js          # Main component
│   │   └── index.js        # Entry point
│   ├── Dockerfile          # Frontend container
│   ├── nginx.conf          # Web server config
│   └── package.json        # Dependencies
│
├── backend/                  # Node.js API
│   ├── server.js           # Main server file
│   ├── uploads/            # File uploads
│   ├── Dockerfile          # Backend container
│   └── package.json        # Dependencies
│
├── docker-compose.yml       # Multi-container orchestration
├── init.sql                # Database initialization
├── .env                    # Environment variables
└── README.md              # This file
```

---

## 🔧 Configuration

### **Environment Variables** (`.env`)

```bash
# Database
DB_HOST=db
DB_USER=admin
DB_PASSWORD=SecurePassword123!    # CHANGE THIS!
DB_NAME=connectontime
DB_ROOT_PASSWORD=RootPassword123! # CHANGE THIS!

# Security
JWT_SECRET=change-this-secret     # CHANGE THIS!

# Application
NODE_ENV=production
PORT=3000
```

**⚠️ IMPORTANT:** Change passwords and secrets before deploying to production!

---

## 🔌 API Endpoints

### **Public Endpoints**
```bash
GET    /                        # API info
GET    /health                  # Health check
GET    /api/products            # Get all products
GET    /api/products/:id        # Get single product
POST   /api/orders              # Create order
POST   /api/auth/login          # Login
POST   /api/auth/register       # Register
```

### **Admin Endpoints (Requires Auth)**
```bash
POST   /api/products            # Add product
PUT    /api/products/:id        # Update product
DELETE /api/products/:id        # Delete product
GET    /api/orders              # Get all orders
PATCH  /api/orders/:id/status   # Update order status
POST   /api/import/amazon       # Import from Amazon
POST   /api/import/aliexpress   # Import from AliExpress
POST   /api/import/csv          # Import CSV
GET    /api/admin/stats         # Get statistics
```

---

## 🚀 Deployment to Production

### **Option 1: AWS (Recommended)**
See `AWS_DEPLOYMENT_GUIDE.md` for complete instructions with:
- ECS container deployment
- RDS database
- Load balancer
- Auto-scaling
- CloudFront CDN

### **Option 2: DigitalOcean**
```bash
# 1. Create Droplet with Docker
# 2. Copy project files
# 3. Run docker-compose up -d
```

### **Option 3: Heroku**
```bash
heroku container:login
heroku create connect-on-time
heroku container:push web
heroku container:release web
```

---

## 📊 Database Schema

### **Products Table**
- `id`, `name`, `price`, `category`, `stock`
- `image`, `description`, `supplier`, `rating`

### **Users Table**
- `id`, `email`, `password`, `name`, `role`

### **Orders Table**
- `id`, `order_number`, `customer_name`, `email`
- `address`, `total`, `status`, `created_at`

### **Order Items Table**
- `id`, `order_id`, `product_id`, `quantity`, `price`

---

## 🔒 Security Features

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Rate limiting
- ✅ Helmet.js security headers
- ✅ CORS configuration
- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ Input validation

---

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
npm test

# Test with Docker
docker-compose up --build
```

---

## 🐛 Troubleshooting

### **Port Already in Use**
```bash
# Stop conflicting services
docker-compose down
lsof -ti:80 | xargs kill
lsof -ti:3000 | xargs kill
```

### **Database Connection Failed**
```bash
# Wait for database to be ready (30 seconds)
# Check database logs
docker-compose logs db
```

### **Frontend Not Loading**
```bash
# Rebuild frontend
docker-compose up --build frontend
```

### **Can't Login as Admin**
```bash
# Check backend logs
docker-compose logs backend

# Verify database has users
docker exec -it connect-db mysql -u admin -p
USE connectontime;
SELECT * FROM users;
```

---

## 📈 Performance Optimization

### **For Production:**
1. Enable Redis caching
2. Use CDN for static assets
3. Enable database indexing
4. Implement lazy loading
5. Optimize Docker images
6. Use production builds

### **Scaling:**
- Horizontal: Add more containers
- Vertical: Increase container resources
- Database: Read replicas
- CDN: CloudFront or Cloudflare

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 🆘 Support

- 📧 Email: support@connectontime.com
- 💬 Issues: [GitHub Issues](https://github.com/your-username/connect-on-time/issues)
- 📖 Documentation: See `DEVOPS_DEPLOYMENT_GUIDE.md`

---

## 🎓 Learn More

- [Docker Documentation](https://docs.docker.com)
- [React Documentation](https://react.dev)
- [Express.js Documentation](https://expressjs.com)
- [MySQL Documentation](https://dev.mysql.com/doc)

---

## 🌟 Features Coming Soon

- [ ] Payment integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] AI product recommendations
- [ ] Inventory forecasting

---

## 📊 System Requirements

### **Development:**
- Docker Desktop
- 4GB RAM minimum
- 10GB free disk space

### **Production:**
- 2 CPU cores
- 4GB RAM
- 20GB disk space
- Linux/Ubuntu recommended

---

## 🎉 Success!

If you see this, your dropshipping platform is running successfully!

```
✅ Frontend: http://localhost
✅ Backend: http://localhost:3000
✅ Database: localhost:3306
✅ Admin: admin@connectontime.com
```

**Now start selling! 🚀💰**

---

**Built with ❤️ by the Connect on Time Team**

**⭐ Star this repo if you find it helpful!**
