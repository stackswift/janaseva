# YetaHost Deployment Guide for Janasava

## 🚀 YetaHost-Specific Deployment Instructions

### Step 1: Prepare Your Project

#### 1.1 Update package.json for YetaHost
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "engines": {
    "node": ">=16.0.0"
  }
}
```

#### 1.2 Create .htaccess for Apache (YetaHost uses Apache)
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /server.js [L]

# Enable HTTPS redirect
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

#### 1.3 Update server.js for production
```javascript
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'startbootstrap-simple-sidebar-gh-pages')));

// Trust proxy (important for YetaHost)
app.set('trust proxy', 1);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Step 2: Upload Files via FTP

#### 2.1 Files to Upload
```
/public_html/
├── server.js
├── package.json
├── .htaccess
├── startbootstrap-simple-sidebar-gh-pages/
├── routes/
├── models/
├── config/
├── middleware/
└── uploads/
```

#### 2.2 FTP Upload Instructions
1. Use FileZilla or any FTP client
2. Connect using credentials from YetaHost welcome email
3. Upload all files to `/public_html/` directory
4. Set proper permissions:
   - Files: 644
   - Directories: 755
   - uploads/ directory: 777

### Step 3: Setup Node.js in cPanel

#### 3.1 Access Node.js Selector
1. Login to cPanel
2. Find "Node.js Selector" or "Setup Node.js App"
3. Click "Create Application"

#### 3.2 Configure Node.js App
```
Node.js version: 18.x (or latest available)
Application mode: Production
Application root: /public_html
Application URL: your-domain.com
Application startup file: server.js
```

#### 3.3 Install Dependencies
```bash
# In cPanel Terminal or SSH
cd /home/username/public_html
npm install
```

### Step 4: Database Setup

#### 4.1 Create MongoDB Database (if using local DB)
1. In cPanel, go to "MongoDB Databases"
2. Create new database: `janasava_db`
3. Create user and assign to database
4. Note connection string

#### 4.2 Alternative: Use MongoDB Atlas
- Recommended for better performance
- Get connection string from Atlas
- Whitelist YetaHost IP addresses

### Step 5: Environment Variables

#### 5.1 Create .env file
```bash
NODE_ENV=production
PORT=3000
MONGO_URI=mongodb://localhost:27017/janasava_db
SESSION_SECRET=your-super-secret-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

#### 5.2 Upload .env file
- Upload via FTP to `/public_html/`
- Set permissions to 600 for security

### Step 6: SSL Certificate Setup

#### 6.1 Enable SSL in cPanel
1. Go to "SSL/TLS" in cPanel
2. Choose "Let's Encrypt" (free)
3. Enable for your domain
4. Force HTTPS redirect

### Step 7: Final Configuration

#### 7.1 Update Subdomain/Domain
```javascript
// In server.js, update for your domain
const allowedOrigins = [
  'https://yourdomain.com',
  'https://www.yourdomain.com'
];
```

#### 7.2 Test Deployment
1. Visit your domain
2. Check all routes work
3. Test file uploads
4. Verify database connections

## 🔧 YetaHost-Specific Optimizations

### File Upload Limits
```javascript
// Adjust for YetaHost limits
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
    files: 5
  }
});
```

### Memory Management
```javascript
// Add to server.js for better performance
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});
```

## 📊 Monitoring & Maintenance

### Log Files
- Access logs via cPanel File Manager
- Location: `/home/username/logs/`

### Performance Monitoring
```javascript
// Add basic monitoring
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memory: process.memoryUsage()
  });
});
```

## 🚨 Troubleshooting

### Common Issues

1. **Node.js App Not Starting**
   - Check startup file path
   - Verify package.json scripts
   - Check error logs in cPanel

2. **File Upload Issues**
   - Check uploads/ directory permissions (777)
   - Verify file size limits
   - Check disk space usage

3. **Database Connection Issues**
   - Verify MongoDB service is running
   - Check connection string
   - Whitelist YetaHost IP in MongoDB Atlas

4. **SSL/HTTPS Issues**
   - Force HTTPS in .htaccess
   - Update all internal links to HTTPS
   - Check mixed content warnings

### Support Contacts
- YetaHost Support: 24/7 via cPanel ticket system
- Live Chat available on website
- Email: support@yetahost.com

## 💡 Pro Tips

1. **Use Git for Updates**
   ```bash
   # In SSH terminal
   cd /home/username/public_html
   git pull origin main
   npm install --production
   ```

2. **Backup Strategy**
   - YetaHost provides daily backups
   - Also backup your .env file manually
   - Export database regularly

3. **Performance Optimization**
   - Enable gzip compression in .htaccess
   - Use CDN for static assets
   - Optimize images before upload

## 🎯 Post-Deployment Checklist

- [ ] Domain/subdomain configured
- [ ] SSL certificate installed
- [ ] Environment variables set
- [ ] Database connected
- [ ] File uploads working
- [ ] All routes accessible
- [ ] Google OAuth working (if used)
- [ ] Error pages customized
- [ ] Analytics/monitoring setup
- [ ] Backup verification

Your Janasava project should now be fully deployed on YetaHost! 🚀
