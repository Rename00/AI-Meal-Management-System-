# Testing Guide for Hisabi

## Unit Testing

### Backend Tests

```bash
cd backend
npm test
```

### Sample Test Files

**tests/auth.test.js**
```javascript
const request = require('supertest');
const app = require('../src/server');

describe('Auth Routes', () => {
  test('POST /api/auth/register - Register new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '+8801700000001',
        password: 'test123456',
        confirmPassword: 'test123456'
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.tokens).toBeDefined();
  });

  test('POST /api/auth/login - Login user', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'john@example.com',
        password: 'test123456'
      });

    expect(response.status).toBe(200);
    expect(response.body.data.tokens.accessToken).toBeDefined();
  });
});
```

## API Testing

### Using Postman

1. Import [Postman Collection](./postman-collection.json)
2. Set environment variables:
   - `baseUrl`: http://localhost:5000/api
   - `token`: JWT from login
3. Run collections

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"john@test.com",
    "phone":"+8801700000001",
    "password":"test123456",
    "confirmPassword":"test123456"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"john@test.com",
    "password":"test123456"
  }'
```

## Mobile App Testing

### Manual Testing

**Login Screen**
- [ ] Email validation
- [ ] Password validation
- [ ] Login success
- [ ] Error handling
- [ ] OTP login works

**Meal Submission**
- [ ] Submit breakfast/lunch/dinner
- [ ] Partial meal works
- [ ] No duplicate submissions
- [ ] Meal appears in history

**Billing**
- [ ] Current bill displays correctly
- [ ] Meal rate calculates correctly
- [ ] Payment status shows
- [ ] Payment initiation works

### Automated Testing

```bash
cd mobile-app
npm test -- MealSubmitScreen.test.js
```

## Load Testing

### Using Artillery

```bash
npm install -g artillery

# Create load test
artillery quick --count 100 --num 10 http://localhost:5000/api/health

# Run scenarios
artillery run load-test.yml
```

**load-test.yml**
```yaml
config:
  target: 'http://localhost:5000/api'
  phases:
    - duration: 60
      arrivalRate: 10
      rampTo: 50

scenarios:
  - name: 'Login and Submit Meal'
    flow:
      - post:
          url: '/auth/login'
          json:
            email: 'test@example.com'
            password: 'test123456'
          capture:
            - json: '$.data.tokens.accessToken'
              as: 'token'
      - post:
          url: '/meal/{{ messId }}/submit'
          headers:
            Authorization: 'Bearer {{ token }}'
          json:
            date: '{{ now }}'
            breakfast: 1
            lunch: 1
            dinner: 1
```

## Performance Testing

### Benchmark Backend

```javascript
// benchmark.js
const axios = require('axios');

async function benchmark() {
  const iterations = 1000;
  const startTime = Date.now();

  for (let i = 0; i < iterations; i++) {
    await axios.get('http://localhost:5000/api/health');
  }

  const endTime = Date.now();
  const avgTime = (endTime - startTime) / iterations;

  console.log(`Average response time: ${avgTime.toFixed(2)}ms`);
}

benchmark();
```

Run: `node benchmark.js`

## Security Testing

### SQL Injection Test
```bash
curl "http://localhost:5000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin\" OR \"1\"=\"1",
    "password": "test"
  }'

# Should return error, not bypass auth
```

### XSS Test
```bash
# Try to submit meal with script tag
curl "http://localhost:5000/api/meal/submit" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "date": "2025-03-15",
    "notes": "<script>alert(1)</script>"
  }'

# Should sanitize input
```

### CORS Test
```bash
curl -i -X OPTIONS http://localhost:5000/api/auth/login \
  -H "Origin: http://malicious.com" \
  -H "Access-Control-Request-Method: POST"

# Should only allow configured origins
```

## Test Coverage Report

```bash
npm test -- --coverage
```

Target coverage:
- Statements: 80%+
- Branches: 75%+
- Functions: 80%+
- Lines: 80%+

## Continuous Integration

### GitHub Actions Workflow

**.github/workflows/test.yml**
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      mongodb:
        image: mongo:6
        options: >-
          --health-cmd "mongo --eval 'db.adminCommand(\"ping\")'"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 27017:27017

    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        run: npm test
        env:
          MONGODB_URI: mongodb://localhost:27017/hisabi-test
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

---

**Testing Priority**: Unit > Integration > E2E > Load
**Test First Modules**: Auth, Billing, Payment
**Regression Testing**: Before each release
