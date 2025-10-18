# Janasava Deployment Guide

## 🚀 Platform-Specific Deployment Instructions

### 1. Heroku Deployment

#### Prerequisites
- Heroku CLI installed
- Git repository initialized

#### Steps
```bash
# Login to Heroku
heroku login

# Create Heroku app
heroku create janasava-app

# Set environment variables
heroku config:set MONGO_URI="your_mongodb_uri"
heroku config:set GOOGLE_CLIENT_ID="your_google_client_id"
heroku config:set GOOGLE_CLIENT_SECRET="your_google_client_secret"
heroku config:set SESSION_SECRET="your_session_secret"
heroku config:set NODE_ENV="production"

# Deploy
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

### 2. Railway Deployment

#### Steps
1. Connect your GitHub repository to Railway
2. Set environment variables in Railway dashboard:
   - `MONGO_URI`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `SESSION_SECRET`
   - `NODE_ENV=production`
3. Deploy automatically from GitHub

### 3. Vercel Deployment

#### Prerequisites
- Vercel CLI or GitHub integration

#### Steps
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### 4. DigitalOcean App Platform

#### Steps
1. Create new app from GitHub repository
2. Set environment variables in app settings
3. Configure build and run commands:
   - Build: `npm install`
   - Run: `npm start`

### 5. AWS EC2 Deployment

#### Prerequisites
- EC2 instance with Node.js installed
- Domain name (optional)

#### Steps
```bash
# Clone repository
git clone <your-repo-url>
cd janasava-document-services

# Install dependencies
npm install

# Install PM2 for process management
npm install -g pm2

# Set environment variables
export MONGO_URI="your_mongodb_uri"
export GOOGLE_CLIENT_ID="your_google_client_id"
export GOOGLE_CLIENT_SECRET="your_google_client_secret"
export SESSION_SECRET="your_session_secret"
export NODE_ENV="production"

# Start with PM2
pm2 start server.js --name "janasava"

# Save PM2 configuration
pm2 save
pm2 startup
```

## 🔧 Environment Variables Required

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | `123456789-abcdef.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | `GOCSPX-abcdefghijklmnop` |
| `SESSION_SECRET` | Session encryption key | `your-super-secret-key-here` |
| `NODE_ENV` | Environment mode | `production` |
| `PORT` | Server port (auto-set by most platforms) | `3000` |

## 🛡️ Security Checklist

- [ ] Strong session secret configured
- [ ] MongoDB URI uses authentication
- [ ] Google OAuth credentials are valid
- [ ] HTTPS enabled in production
- [ ] File upload limits set
- [ ] Environment variables secured
- [ ] Error messages don't expose sensitive data

## 📊 Monitoring

### Health Check Endpoint
Create a health check at `/health`:

```javascript
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});
```

### Logging
- Use proper logging in production
- Monitor application performance
- Set up error tracking (Sentry, etc.)

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    - run: npm install
    - run: npm test
    # Add deployment steps here
```

## 🚨 Troubleshooting

### Common Issues
1. **MongoDB Connection**: Ensure IP whitelist includes deployment server
2. **File Uploads**: Check directory permissions
3. **Google OAuth**: Verify redirect URIs match deployment domain
4. **Session Issues**: Ensure session secret is consistent

### Debug Mode
Set `NODE_ENV=development` to see detailed error messages during debugging.
