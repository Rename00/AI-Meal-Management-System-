# Hisabi - Automated Meal Management System

## 🎯 Project Overview

Hisabi is a production-ready automated meal management platform designed for hostels, bachelor messes, dormitories, student halls, offices, and shared living spaces.

**Key Features:**
- Automated meal counting and submission
- Monthly billing with auto meal rate calculation
- Payment gateway integration (bKash, Nagad, Stripe)
- Member and expense management
- Comprehensive analytics and reporting
- Mobile app + Web dashboard
- Multi-role based access control

## 🏗️ Project Structure

```
hisabi/
├── backend/                      # Node.js + Express Backend
│   ├── src/
│   │   ├── config/               # Configuration files
│   │   ├── models/               # MongoDB Schemas
│   │   ├── controllers/          # Business logic
│   │   ├── routes/               # API endpoints
│   │   ├── middleware/           # Auth, error handling, validation
│   │   ├── utils/                # Utilities
│   │   ├── services/             # Business services
│   │   └── server.js             # Express app setup
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
│
├── mobile-app/                   # React Native + Expo
│   ├── app/                      # App screens & navigation
│   ├── components/               # Reusable components
│   ├── utils/                    # Utilities
│   ├── store/                    # Redux state management
│   ├── services/                 # API services
│   ├── app.json                  # Expo config
│   └── package.json
│
├── admin-dashboard/              # Next.js Admin Panel
│   ├── app/                      # Next.js pages
│   ├── components/               # React components
│   ├── services/                 # API services
│   ├── store/                    # Redux store
│   ├── styles/                   # CSS modules
│   ├── pages/                    # API routes
│   ├── next.config.js
│   └── package.json
│
├── docker-compose.yml            # Docker Compose setup
├── .github/workflows/            # CI/CD pipelines
├── README.md
└── .gitignore
```

## 🚀 Quick Start

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Setup Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Using Docker Compose**
   ```bash
   docker-compose up
   ```

### Database

- **MongoDB Atlas** (Production)
- **Local MongoDB** (Development via Docker Compose)

## 📱 Mobile App Setup

1. **Install Dependencies**
   ```bash
   cd mobile-app
   npm install
   ```

2. **Run with Expo**
   ```bash
   npx expo start
   ```

3. **Scan QR Code** with Expo Go app

## 🖥️ Admin Dashboard Setup

1. **Install Dependencies**
   ```bash
   cd admin-dashboard
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Access** at `http://localhost:3000`

## 🔑 API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/send-otp` - Send OTP
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/refresh-token` - Refresh JWT
- `POST /api/auth/logout` - User logout

### Mess Management
- `POST /api/mess` - Create mess
- `GET /api/mess/my-messes` - Get user's messes
- `POST /api/mess/join` - Join mess by invite code
- `GET /api/mess/:messId` - Get mess details
- `GET /api/mess/:messId/members` - Get members
- `PUT /api/mess/:messId` - Update mess
- `DELETE /api/mess/:messId/members/:memberId` - Remove member

### Meals
- `POST /api/meal/:messId/submit` - Submit meal
- `POST /api/meal/:messId/turn-off` - Turn off meal
- `GET /api/meal/:messId/history` - Get meal history
- `GET /api/meal/:messId/daily` - Get daily meals

### Expenses
- `POST /api/expense/:messId` - Add expense
- `GET /api/expense/:messId` - Get expenses
- `GET /api/expense/:messId/summary` - Monthly summary
- `PUT /api/expense/:messId/:expenseId` - Update expense
- `DELETE /api/expense/:messId/:expenseId` - Delete expense

### Billing
- `POST /api/bill/:messId/generate` - Generate bills
- `GET /api/bill/:messId/current` - Current bill
- `GET /api/bill/:messId/history` - Bill history
- `PUT /api/bill/:messId/:billId` - Update bill

### Payments
- `POST /api/payment/:messId/initiate` - Initiate payment
- `GET /api/payment/:messId/history` - Payment history
- `GET /api/payment/status/:transactionId` - Payment status
- `POST /api/payment/:paymentId/refund` - Refund payment

### Admin
- `GET /api/admin/dashboard/stats` - Dashboard stats
- `GET /api/admin/dashboard/revenue` - Revenue analytics
- `GET /api/admin/users` - All users
- `GET /api/admin/messes` - All messes

## 🗄️ Database Schema

### Users
- User authentication & profile
- Role-based access (Member, Manager, Accountant, Admin, Super Admin)

### Mess
- Mess information & configuration
- Manager & member relationships
- Subscription & settings

### Meal
- Daily meal submissions
- Breakfast, Lunch, Dinner tracking
- Meal count history

### Expense
- Daily expenses with categories
- Approval workflow
- Receipt tracking

### Bill
- Monthly billing
- Meal rate calculations
- Payment tracking

### Payment
- Payment initiation & processing
- Transaction history
- Refund management

### Notification
- User notifications
- Multi-channel delivery (in-app, push, email, SMS)

## 🔐 Security

- JWT Authentication with refresh tokens
- Role-based authorization
- Password hashing (bcryptjs)
- Input validation & sanitization
- Rate limiting
- Helmet.js for HTTP headers
- Audit logging
- CORS protection

## 💳 Payment Integration

### Supported Gateways
1. **bKash** - Bangladesh mobile payment
2. **Nagad** - Bangladesh mobile payment
3. **Stripe** - International payments

### Payment Webhook
- Secure webhook endpoint for payment confirmations
- Transaction verification
- Bill status updates

## 📊 Business Logic

### Meal Rate Calculation
```
Meal Rate = Total Monthly Expense / Total Monthly Meals
User Bill = User Total Meals × Meal Rate
```

### Meal Values
- Breakfast: 0.5
- Lunch: 1
- Dinner: 1

### Bill Status
- Generated → Sent → Partially Paid → Paid / Overdue

## 🚢 Deployment

### Backend
- **Options**: Render, Railway, AWS, DigitalOcean
- **Database**: MongoDB Atlas
- **Environment Variables**: Configure in hosting platform

### Frontend
- **Admin Dashboard**: Vercel (Next.js)
- **Mobile App**: Expo Go or EAS Build

### Docker
```bash
docker-compose up -d
```

## 📈 Scaling to 100k Users

1. **Database Optimization**
   - Index optimization
   - Query optimization
   - Data sharding if needed

2. **Caching**
   - Redis for session management
   - Cache aggregated reports

3. **API Optimization**
   - Pagination
   - Lazy loading
   - GraphQL for flexible queries

4. **Infrastructure**
   - Load balancing
   - Auto-scaling
   - CDN for static assets

5. **Monitoring**
   - Application monitoring (DataDog, New Relic)
   - Error tracking (Sentry)
   - Performance metrics

## 💰 Monetization Model

### Subscription Plans

**Starter (500 BDT/month)**
- Up to 50 members
- Basic meal tracking
- Manual billing

**Growth (1500 BDT/month)**
- Up to 200 members
- Auto meal tracking
- Auto billing
- Analytics & Notifications

**Enterprise (5000 BDT/month)**
- Up to 1000 members
- All Growth features
- Custom branding
- API access
- Priority support

### Additional Revenue
- Commission on payments (2-3%)
- White-label solutions
- Premium analytics
- Advanced reporting

## 🛠️ Technology Stack

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcryptjs for password hashing

**Frontend Mobile**
- React Native + Expo
- Redux Toolkit for state management
- Axios for API calls

**Admin Dashboard**
- Next.js + React.js
- TailwindCSS for styling
- Redux for state management

**DevOps**
- Docker & Docker Compose
- GitHub Actions for CI/CD
- MongoDB Atlas for database

## 📝 Testing

- **Unit Tests**: Jest
- **Integration Tests**: Supertest
- **Load Testing**: Artillery
- **E2E Testing**: Detox (Mobile)

## 📚 Documentation

- API Documentation: Swagger/OpenAPI
- Mobile App Guides
- Admin Dashboard Guides
- Deployment Instructions

## 🤝 Contributing

1. Create a feature branch
2. Commit changes
3. Push to branch
4. Create Pull Request

## 📄 License

MIT License - feel free to use this project

## 📞 Support

For issues and questions, create an issue on GitHub.

---

**Built with ❤️ by Hisabi Team**
