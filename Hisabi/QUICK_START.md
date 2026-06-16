# Hisabi - Quick Start Guide

Welcome to **Hisabi**, the complete meal management system for hostels, messes, and shared living spaces.

## 🚀 5-Minute Quick Start

### Prerequisites
- Node.js v16+ ([Download](https://nodejs.org/))
- npm v8+ (comes with Node)
- MongoDB (free tier on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Step 1: Clone/Extract Project
```bash
cd Hisabi
```

### Step 2: Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URL
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hisabi
# JWT_SECRET=your-secret-key

npm run dev
```

Backend runs on **http://localhost:5000**

### Step 3: Mobile App Setup
```bash
cd mobile-app
npm install
npx expo start
```

Scan QR code with Expo Go app or use an emulator.

### Step 4: Admin Dashboard Setup
```bash
cd admin-dashboard
npm install
npm run dev
```

Dashboard runs on **http://localhost:3000**

## 📱 Test Login Credentials

After initial setup, register a new account or use:
```
Email: admin@hisabi.com
Password: test@123456
```

## 📚 Full Documentation

| Guide | Purpose |
|-------|---------|
| [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) | Deploy to production |
| [TESTING_GUIDE.md](./TESTING_GUIDE.md) | Run tests & QA |
| [BUSINESS_STRATEGY.md](./BUSINESS_STRATEGY.md) | Monetization & growth |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Complete overview |
| [backend/README.md](./backend/README.md) | API documentation |

## 🎯 Key Features

### 🍽️ Meal Management
- Submit meals (breakfast/lunch/dinner)
- Track daily consumption
- View meal history

### 💰 Billing System
- Auto meal rate calculation
- Monthly bill generation
- Payment tracking

### 📊 Admin Dashboard
- User & mess management
- Revenue analytics
- Expense approval

### 📱 Mobile App
- React Native with Expo
- Offline support
- Dark mode

### 💳 Payment Integration
- bKash, Nagad, Stripe ready
- Transaction tracking
- Refund support

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│         Mobile App (React Native)       │
│  + Admin Dashboard (Next.js)            │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│      Backend API (Node.js + Express)    │
│  REST API | Auth | Business Logic       │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│    MongoDB Atlas (Cloud Database)       │
│  9 Collections | 100+ Indexes           │
└─────────────────────────────────────────┘
```

## 🔐 Security Features

✅ JWT Authentication  
✅ Password Hashing (bcryptjs)  
✅ Role-Based Access Control  
✅ Rate Limiting  
✅ Input Validation  
✅ CORS Protection  
✅ Audit Logging  

## 📦 Tech Stack

**Backend**: Node.js + Express + MongoDB + Mongoose  
**Mobile**: React Native + Expo + Redux  
**Admin**: Next.js + React + Tailwind CSS + Redux  
**Database**: MongoDB 6.0+  
**Deployment**: Render/Railway (Backend) + Vercel (Frontend)  

## 💡 Common Commands

```bash
# Start all services
docker-compose up

# Run backend tests
cd backend && npm test

# Check linting
npm run lint

# Build for production
npm run build

# Start production server
npm start

# View logs
docker logs hisabi-backend
```

## 🐛 Troubleshooting

### Port 5000 already in use
```bash
lsof -i :5000
kill -9 <PID>
```

### MongoDB connection error
- Verify connection string in .env
- Check IP whitelist on MongoDB Atlas
- Ensure database name matches

### Expo app won't load
```bash
npm install expo@latest
npx expo prebuild --clean
npx expo start --clear
```

## 📈 Deployment Checklist

- [ ] Setup MongoDB Atlas cluster
- [ ] Configure environment variables
- [ ] Deploy backend to Render/Railway
- [ ] Deploy admin dashboard to Vercel
- [ ] Build & submit mobile app
- [ ] Setup payment gateways
- [ ] Configure email/SMS services
- [ ] Enable HTTPS certificates
- [ ] Setup monitoring & alerts
- [ ] Prepare launch materials

## 🚀 Next Steps

1. **Complete Setup** → Follow 5-minute quick start above
2. **Explore APIs** → Visit `http://localhost:5000/api/docs`
3. **Test Features** → Register account, submit meals
4. **Deploy** → Follow DEPLOYMENT_GUIDE.md
5. **Monetize** → Setup payment gateways
6. **Launch** → Start marketing to users

## 💬 Need Help?

- 📧 Email: support@hisabi.app
- 📚 Docs: See documentation files above
- 🐛 Issues: Check troubleshooting section
- 💡 Ideas: Create issue on GitHub

## 📄 License

MIT - Feel free to use and modify!

## 🎉 Ready to Launch!

Congratulations! You now have a **complete, production-ready meal management system**.

**Let's transform meal management! 🚀**

---

**Created with ❤️ by the Hisabi Team**  
**Version**: 1.0.0 | **Last Updated**: March 2025
