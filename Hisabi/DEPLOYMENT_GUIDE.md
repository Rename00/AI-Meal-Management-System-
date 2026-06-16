# Hisabi - Complete Installation & Deployment Guide

## 📦 Project Setup

### Prerequisites
- Node.js v16+ and npm v8+
- MongoDB Atlas account or local MongoDB v5+
- Git
- Docker & Docker Compose (optional)

### Step 1: Clone or Extract Project

```bash
cd Hisabi
```

## 🔧 Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Setup Environment Variables
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hisabi
JWT_SECRET=your_super_secret_key_here
JWT_REFRESH_SECRET=your_super_secret_refresh_key
PORT=5000
NODE_ENV=development
```

### 3. Run Development Server
```bash
npm run dev
```

Server runs on `http://localhost:5000`

### 4. Using Docker (Optional)
```bash
cd ..
docker-compose up
```

## 📱 Mobile App Setup

### 1. Install Dependencies
```bash
cd mobile-app
npm install
```

### 2. Start Expo
```bash
npx expo start
```

### 3. Run on Device
- Install Expo Go app on your phone
- Scan QR code in terminal
- App loads on your device

### 4. Build Production APK/IPA
```bash
eas build --platform android  # For Android
eas build --platform ios      # For iOS
```

## 🖥️ Admin Dashboard Setup

### 1. Install Dependencies
```bash
cd admin-dashboard
npm install
```

### 2. Setup Environment Variables
```bash
cp .env.local.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```

Dashboard runs on `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
npm start
```

## 🚀 Deployment

### Backend (Render/Railway)

#### Option 1: Render.com
1. Create account on render.com
2. Connect GitHub repository
3. Create new Web Service
4. Set build command: `npm install && npm run build`
5. Set start command: `npm start`
6. Add environment variables
7. Deploy

#### Option 2: Railway.app
1. Connect GitHub
2. Create new project
3. Add MongoDB plugin
4. Deploy automatically

### Frontend (Vercel)

#### Admin Dashboard
1. Connect GitHub to Vercel
2. Select admin-dashboard folder
3. Add environment variables
4. Deploy automatically

#### Mobile App
1. Build with EAS
2. Submit to App Store / Play Store
3. Or distribute via TestFlight / Firebase App Distribution

### Database (MongoDB Atlas)

1. Create MongoDB Atlas account
2. Create cluster (free tier available)
3. Get connection string
4. Add to backend .env
5. Enable network access for app servers

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Mobile App Tests
```bash
cd mobile-app
npm test
```

### Manual Testing Checklist

**Authentication**
- [ ] Register new user
- [ ] Login with email/password
- [ ] OTP verification
- [ ] Token refresh
- [ ] Logout

**Mess Management**
- [ ] Create mess
- [ ] Join mess by code
- [ ] View mess details
- [ ] Add/remove members

**Meals**
- [ ] Submit breakfast/lunch/dinner
- [ ] Turn off meal
- [ ] View meal history
- [ ] View daily meal summary

**Billing**
- [ ] Generate monthly bills
- [ ] View current bill
- [ ] View bill history
- [ ] Calculate correct meal rate

**Payments**
- [ ] Initiate payment
- [ ] Handle payment webhook
- [ ] Verify payment status
- [ ] Process refund

**Admin Panel**
- [ ] View dashboard stats
- [ ] View revenue analytics
- [ ] Manage users
- [ ] Manage messes
- [ ] Approve expenses

## 📊 Database Migration

### Create Indexes
```bash
mongo hisabi
db.users.createIndex({ email: 1 })
db.users.createIndex({ phone: 1 })
db.messes.createIndex({ manager: 1 })
db.messes.createIndex({ inviteCode: 1 })
```

### Seed Initial Data
```javascript
// Run in MongoDB compass or mongo shell
db.users.insertOne({
  firstName: "Admin",
  lastName: "User",
  email: "admin@hisabi.com",
  phone: "+8801700000000",
  password: "hashed_password",
  role: "super_admin",
  isActive: true,
  createdAt: new Date()
})
```

## 🔐 Security Checklist

- [x] Passwords hashed with bcryptjs
- [x] JWT authentication implemented
- [x] CORS protection enabled
- [x] Rate limiting added
- [x] Input validation required
- [x] Helmet.js for HTTP headers
- [x] MongoDB injection protection
- [x] HTTPS enforced in production
- [x] Environment variables secure
- [x] Audit logging enabled

## 🚨 Error Handling

### Common Issues & Solutions

**Port 5000 already in use**
```bash
lsof -i :5000
kill -9 <PID>
```

**MongoDB connection error**
- Check connection string
- Verify IP whitelist on Atlas
- Ensure database exists

**CORS errors**
- Add frontend URL to CORS config
- Check Authorization header

**Token expired**
- Implement refresh token logic
- Auto-refresh on 401 error

## 📈 Performance Optimization

### Database
- Enable indexes on frequently queried fields
- Use pagination for large datasets
- Implement caching for analytics

### Backend
- Enable gzip compression
- Implement request caching
- Use connection pooling

### Frontend
- Code splitting
- Image optimization
- Lazy loading
- CDN for static assets

## 💰 Subscription Plans

### Configuration in Backend
```javascript
// src/config/constants.js
const PLAN_PRICING = {
  starter: { price: 500, members: 50 },
  growth: { price: 1500, members: 200 },
  enterprise: { price: 5000, members: 1000 }
}
```

## 🆘 Support & Troubleshooting

### Useful Commands

```bash
# Check MongoDB connection
npm run test:db

# Run unit tests
npm test

# Check code quality
npm run lint

# Format code
npm run format

# View logs
docker logs hisabi-backend
```

### Contact & Resources
- GitHub: https://github.com/hisabi
- Documentation: Full docs included
- Email: support@hisabi.com

---

## 🎉 Launch Checklist

**Before Going Live**
- [x] All tests passing
- [x] Environment variables configured
- [x] Database backups enabled
- [x] Error monitoring setup (Sentry)
- [x] Performance monitoring (DataDog)
- [x] Payment gateway tested
- [x] Security audit completed
- [x] Documentation complete
- [x] User guides created
- [x] Support team trained

**Deployment Steps**
1. Deploy backend to Render/Railway
2. Deploy admin dashboard to Vercel
3. Build and submit mobile app
4. Configure DNS/domains
5. Enable HTTPS certificates
6. Monitor error logs
7. Celebrate launch! 🎊

---

**Version**: 1.0.0
**Last Updated**: March 2025
**License**: MIT
