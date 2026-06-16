# Installation Troubleshooting Guide

## Common Issues & Solutions

### ❌ MongoDB Connection Error: "connect ECONNREFUSED"

**Problem**: Backend can't connect to MongoDB
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions**:
1. **Using MongoDB Atlas**
   ```
   ✓ Check connection string in .env
   ✓ Verify IP whitelist includes your IP
   ✓ Test connection: mongo "mongodb+srv://user:pass@cluster.mongodb.net/hisabi"
   ```

2. **Using Local MongoDB**
   ```bash
   # Start MongoDB
   mongod
   
   # Or with Docker
   docker run -d -p 27017:27017 mongo:6
   ```

---

### ❌ Port 5000/3000 Already in Use

**Problem**: Port is occupied by another process
```
Error: listen EADDRINUSE :::5000
```

**Solution**:
```bash
# Find and kill process using port 5000
lsof -i :5000
kill -9 <PID>

# Or use a different port
PORT=5001 npm run dev
```

---

### ❌ npm install Fails

**Problem**: Dependencies won't install

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Use exact versions
npm install --save-exact

# Try different registry
npm config set registry https://registry.npmjs.org/
```

---

### ❌ Expo App Won't Load

**Problem**: Mobile app crashes or won't start

**Solutions**:
```bash
# Clear Expo cache
npx expo prebuild --clean

# Clear npm cache
npm cache clean --force

# Reinstall Expo
npm uninstall expo
npm install expo@latest

# Start fresh
rm -rf node_modules
npm install
npx expo start --clear
```

---

### ❌ JWT Token Errors

**Problem**: "Invalid token" or "jwt malformed"

**Solutions**:
1. Check JWT_SECRET in .env
2. Ensure token format is: `Bearer <token>`
3. Clear localStorage: `localStorage.clear()`
4. Regenerate tokens

---

### ❌ CORS Errors

**Problem**: "Access to XMLHttpRequest has been blocked by CORS policy"

**Solutions**:
1. Check backend CORS configuration:
   ```javascript
   app.use(cors({
     origin: ['http://localhost:3000', 'http://localhost:5000'],
     credentials: true
   }));
   ```

2. Ensure API calls use correct headers:
   ```javascript
   headers: {
     'Content-Type': 'application/json',
     'Authorization': `Bearer ${token}`
   }
   ```

---

### ❌ Environment Variables Not Loading

**Problem**: .env values are undefined

**Solutions**:
```bash
# Restart development server after changing .env
npm run dev

# For Next.js, prefix with NEXT_PUBLIC_
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Check if .env is in correct location
ls -la .env

# Verify format (no spaces around =)
CORRECT_FORMAT=value
WRONG_FORMAT = value
```

---

### ❌ Mobile API Calls Fail with "Network Error"

**Problem**: Mobile app can't reach backend

**Solutions**:
1. **Check API URL**:
   ```javascript
   // Use machine IP for device testing, not localhost
   const API_URL = 'http://192.168.1.5:5000/api'  // ✓ Correct
   const API_URL = 'http://localhost:5000/api'    // ✗ Wrong for device
   ```

2. **Check firewall**:
   ```bash
   # Allow port 5000
   sudo ufw allow 5000
   ```

3. **Test connectivity**:
   ```bash
   curl http://192.168.1.5:5000/api/health
   ```

---

### ❌ Database Migration Error

**Problem**: Schema validation fails

**Solutions**:
```bash
# Drop collection and recreate
use hisabi
db.users.drop()
db.meals.drop()

# Or drop entire database
db.dropDatabase()

# Restart and let migrations run
npm run dev
```

---

### ❌ Out of Memory Error

**Problem**: Node.js heap out of memory

**Solutions**:
```bash
# Increase heap size
NODE_OPTIONS=--max-old-space-size=4096 npm run dev

# Or in Docker
docker run -e NODE_OPTIONS="--max-old-space-size=4096" ...
```

---

### ❌ Payment Gateway Integration Error

**Problem**: bKash/Nagad/Stripe integration fails

**Solutions**:
1. Verify credentials in .env
2. Check API endpoints are correct
3. Ensure IP whitelist is configured
4. Test with sandbox/test mode first
5. Check webhook URL is accessible

---

### ❌ Authentication Still Shows After Logout

**Problem**: Token not properly cleared

**Solutions**:
```javascript
// Mobile App
AsyncStorage.removeItem('userToken');
AsyncStorage.removeItem('refreshToken');
dispatch(logout());

// Web Dashboard
localStorage.removeItem('adminToken');
localStorage.removeItem('adminUser');
```

---

### ❌ Mobile App Build Fails

**Problem**: EAS build error

**Solutions**:
```bash
# Check Expo account
eas account:view

# Clean rebuild
eas build --platform android --clean

# View build logs
eas build:view
```

---

### ❌ Admin Dashboard Page Load Slow

**Problem**: Slow dashboard loading

**Solutions**:
```bash
# Enable Next.js analytics
npm run build

# Check API response times
curl -w "%{time_total}\n" http://localhost:5000/api/admin/stats

# Add caching headers in next.config.js
async headers() {
  return [
    {
      source: '/api/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, s-maxage=60' },
      ],
    },
  ];
}
```

---

## Diagnostic Commands

Run these to diagnose issues:

```bash
# Check Node version
node -v

# Check npm version
npm -v

# Test MongoDB connection
mongo "mongodb+srv://user:pass@cluster.mongodb.net/test"

# Test API health
curl http://localhost:5000/api/health

# Check running processes
lsof -i :5000
lsof -i :3000
lsof -i :27017

# View environment
cat .env

# Check disk space
df -h

# Check memory
free -h

# Test internet connectivity
ping google.com

# Test DNS
nslookup mongodb.com
```

---

## Performance Diagnostics

### Slow API Response

```bash
# Add logging to see execution time
LOG_LEVEL=debug npm run dev

# Monitor in real-time
top
```

### Slow Mobile App

```bash
# Check bundle size
npx expo-size-limit

# Profile with React DevTools
npm install react-devtools
```

### Slow Database Queries

```javascript
// In MongoDB
db.users.aggregate([{$explain: "executionStats"}])

// Check indexes
db.users.getIndexes()
```

---

## Getting Help

### Before contacting support:
1. ✅ Check error messages carefully
2. ✅ Try solutions above
3. ✅ Check logs (console, .log files)
4. ✅ Try restarting service
5. ✅ Check documentation

### When contacting support, provide:
- Full error message (copy-paste)
- Steps to reproduce
- Your environment (OS, Node version, etc.)
- Relevant logs
- Screenshots

### Support Channels
- 📧 Email: support@hisabi.app
- 💬 Discord: [Server Link]
- 📚 Docs: ./README.md
- 🐛 Issues: GitHub Issues

---

**Last Updated**: March 2025
**Version**: 1.0
