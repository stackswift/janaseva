# YetaHost FTP Upload Checklist

## 📁 Files to Upload to `/public_html/`

### Core Application Files
- [ ] `server.js` - Main application file
- [ ] `package.json` - Dependencies and scripts
- [ ] `.env` - Environment variables (create from .env.production)
- [ ] `.htaccess` - Apache configuration
- [ ] `app.js` - If using app.js instead of server.js

### Frontend Files
- [ ] `startbootstrap-simple-sidebar-gh-pages/` - Entire folder
  - [ ] `dashboard.html`
  - [ ] `login.html`
  - [ ] `register.html`
  - [ ] `success.html`
  - [ ] `income-caste.html`
  - [ ] `xerox-services.html`
  - [ ] `pan.html`
  - [ ] `aadhar.html`
  - [ ] `terms.html`
  - [ ] `privacy.html`
  - [ ] `index.html`
  - [ ] `css/` folder
  - [ ] `js/` folder
  - [ ] `assets/` folder

### Backend Directories
- [ ] `routes/` - All route files
  - [ ] `auth.js`
  - [ ] `certificate.js`
  - [ ] `dashboard.js`
  - [ ] `pan.js`
  - [ ] `aadhar.js`
  - [ ] `xerox.js`
  - [ ] `requests.js`

- [ ] `models/` - Database models
  - [ ] `User.js`
  - [ ] `CertificateApplication.js`
  - [ ] `XeroxRequest.js`
  - [ ] `ServiceRequest.js`
  - [ ] `Request.js`

- [ ] `config/` - Configuration files
  - [ ] `passport.js`

- [ ] `middleware/` - Custom middleware
  - [ ] `auth.js`

### Upload Directory
- [ ] `uploads/` - Create empty directory (set permissions 777)

## 🔧 File Permissions to Set

### After FTP Upload, set these permissions:

```bash
# Files (644)
chmod 644 server.js
chmod 644 package.json
chmod 644 .htaccess
chmod 644 startbootstrap-simple-sidebar-gh-pages/*.html
chmod 644 startbootstrap-simple-sidebar-gh-pages/css/*
chmod 644 startbootstrap-simple-sidebar-gh-pages/js/*
chmod 644 routes/*.js
chmod 644 models/*.js
chmod 644 config/*.js
chmod 644 middleware/*.js

# Sensitive files (600)
chmod 600 .env

# Directories (755)
chmod 755 startbootstrap-simple-sidebar-gh-pages/
chmod 755 routes/
chmod 755 models/
chmod 755 config/
chmod 755 middleware/
chmod 755 startbootstrap-simple-sidebar-gh-pages/css/
chmod 755 startbootstrap-simple-sidebar-gh-pages/js/
chmod 755 startbootstrap-simple-sidebar-gh-pages/assets/

# Upload directory (777)
chmod 777 uploads/
```

## 📋 Pre-Upload Checklist

- [ ] Updated `.env` file with production values
- [ ] Tested application locally
- [ ] All dependencies listed in `package.json`
- [ ] Static file paths are relative
- [ ] Database connection string ready
- [ ] SSL certificate planned for domain
- [ ] Domain name configured to point to YetaHost

## 🚀 Post-Upload Steps

1. **cPanel Node.js Setup**
   - [ ] Login to cPanel
   - [ ] Find "Node.js Selector" or "Setup Node.js App"
   - [ ] Create new application
   - [ ] Set startup file to `server.js`
   - [ ] Install dependencies via terminal

2. **Database Setup**
   - [ ] Create MongoDB database (if using local)
   - [ ] Or configure MongoDB Atlas connection
   - [ ] Test database connection

3. **SSL Certificate**
   - [ ] Enable Let's Encrypt SSL in cPanel
   - [ ] Test HTTPS access
   - [ ] Verify automatic HTTP to HTTPS redirect

4. **Testing**
   - [ ] Visit your domain
   - [ ] Test all pages load correctly
   - [ ] Test form submissions
   - [ ] Test file uploads
   - [ ] Check error logs if issues

## 📞 YetaHost Support

If you encounter issues:
- **cPanel Tickets**: Submit via cPanel
- **Live Chat**: Available on yetahost.com
- **Email**: support@yetahost.com
- **24/7 Support**: Available

## 🔍 Common Issues & Solutions

### Issue: Node.js app not starting
**Solution**: Check startup file path in cPanel Node.js settings

### Issue: File uploads not working
**Solution**: Verify uploads/ directory exists and has 777 permissions

### Issue: Database connection failed
**Solution**: Check MongoDB service status and connection string

### Issue: Static files not loading
**Solution**: Verify file paths are relative and .htaccess is uploaded

### Issue: SSL not working
**Solution**: Enable force HTTPS in cPanel and check .htaccess redirect rules
