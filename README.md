# Janasava - Document Services Platform

## 🚀 Deployment Ready Setup

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account
- Google OAuth credentials

### Environment Setup
1. Copy `.env.example` to `.env`
2. Fill in your actual credentials in `.env`

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Variables
- `MONGO_URI`: MongoDB connection string
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `GOOGLE_CLIENT_SECRET`: Google OAuth client secret
- `SESSION_SECRET`: Secret for session encryption
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

### Features
- Document services (PAN, Aadhaar, Income/Caste certificates)
- Xerox and photo services
- Google OAuth authentication
- File upload handling
- Responsive UI

### Project Structure
```
├── config/           # Configuration files
├── middleware/       # Custom middleware
├── models/          # Database models
├── routes/          # API routes
├── startbootstrap-simple-sidebar-gh-pages/  # Frontend files
├── uploads/         # File uploads directory
└── server.js        # Main server file
```

### Deployment Platforms
- Heroku
- Railway
- Vercel
- DigitalOcean
- AWS EC2

### Security Notes
- Never commit `.env` file
- Use strong session secrets
- Validate all file uploads
- Implement rate limiting for production
