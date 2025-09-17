# TinyYOUrl - URL Shortener with QR Codes & Analytics

A production-ready URL shortening application built with React, TypeScript, Express.js, and Supabase. Features include URL shortening, QR code generation, click analytics, and premium features.

## 🚀 Live Demo

- **Production Site**: https://tinyyourl.com
- **Backend API**: https://tinyyourl-api-222258163708.us-central1.run.app

## ✨ Features

### Core Features
- ✅ **URL Shortening** - Create short, memorable links
- ✅ **QR Code Generation** - Instant QR codes for easy sharing
- ✅ **Click Analytics** - Track clicks, geographic data, device info
- ✅ **User Authentication** - Secure login/registration system
- ✅ **Dashboard** - Manage all your URLs in one place

### Advanced Features
- ✅ **Bulk URL Shortening** - Shorten hundreds of URLs at once
- ✅ **Custom Aliases** - Create branded short URLs
- ✅ **Premium Plans** - Advanced analytics and features
- ✅ **Mobile Responsive** - Works perfectly on all devices
- ✅ **SEO Optimized** - Multiple content pages and meta tags

### Business Features
- ✅ **Ad Monetization** - Monetag integration for revenue
- ✅ **Payment Processing** - Stripe integration for premium plans
- ✅ **Analytics Dashboard** - Detailed insights and reports
- ✅ **API Access** - Programmatic URL shortening

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **TypeScript** - Type safety and better development experience
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible components
- **Wouter** - Lightweight routing
- **TanStack Query** - Server state management

### Backend
- **Express.js** - Fast, unopinionated web framework
- **Node.js** - JavaScript runtime
- **JWT Authentication** - Secure token-based auth
- **Rate Limiting** - API protection
- **CORS** - Cross-origin resource sharing

### Database & Infrastructure
- **Supabase** - PostgreSQL database with real-time features
- **Firebase Hosting** - Fast, secure static hosting
- **Google Cloud Run** - Scalable containerized backend
- **Stripe** - Payment processing
- **Monetag** - Ad monetization

## 📦 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd UrlShortPro
   ```

2. **Run the setup script**
   ```bash
   ./setup-local.sh
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Manual Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create environment file**
   ```bash
   cp .env .env.local
   # Edit .env.local with your configuration
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

## 🚀 Deployment

### Prerequisites
- Google Cloud account
- Firebase account
- Supabase account

### Production Deployment

1. **Authenticate with services**
   ```bash
   # Google Cloud
   gcloud auth login
   gcloud config set project linkvault-181c7
   
   # Firebase
   firebase login
   ```

2. **Deploy to production**
   ```bash
   ./deploy-production.sh
   ```

### Manual Deployment

#### Backend (Google Cloud Run)
```bash
# Build and deploy
npm run build
gcloud builds submit --tag gcr.io/linkvault-181c7/tinyyourl-api
gcloud run deploy tinyyourl-api \
  --image gcr.io/linkvault-181c7/tinyyourl-api \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 5173
```

#### Frontend (Firebase Hosting)
```bash
# Build and deploy
npm run build
firebase deploy --only hosting:tinyyourl
```

## 📁 Project Structure

```
UrlShortPro/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Route pages
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utilities and config
│   │   └── main.tsx       # App entry point
│   └── index.html         # HTML template
├── server/                 # Express backend
│   ├── auth.ts            # Authentication logic
│   ├── routes.ts          # API endpoints
│   ├── storage.ts         # Database operations
│   └── index.ts           # Server entry point
├── shared/                 # Shared types/schemas
├── blog/                   # Blog content (NEW!)
└── package.json           # Dependencies
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
# Supabase Configuration
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# JWT Secret
JWT_SECRET=your_jwt_secret

# Frontend Configuration
VITE_API_BASE_URL=http://localhost:5173
VITE_SHORT_URL_DOMAIN=localhost:5173

# Stripe Configuration
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Analytics
GOOGLE_ANALYTICS_ID=your_ga_id
MONETAG_ID=your_monetag_id
```

### Database Schema

The application uses Supabase with the following main tables:
- `users` - User accounts and authentication
- `urls` - Shortened URLs and metadata
- `url_clicks` - Click tracking and analytics
- `sessions` - User sessions

## 📊 Analytics & Monitoring

### Built-in Analytics
- Click tracking with geographic data
- Device and browser statistics
- Referrer tracking
- Real-time dashboard

### External Monitoring
- **Google Analytics** - User behavior and traffic
- **Firebase Analytics** - App performance
- **Cloud Run Logs** - Backend monitoring
- **Supabase Dashboard** - Database monitoring

## 💰 Monetization

### Revenue Streams
1. **Premium Subscriptions** - Advanced features via Stripe
2. **Ad Revenue** - Monetag integration
3. **API Access** - Paid API usage

### Pricing Tiers
- **Free** - Basic URL shortening, QR codes, basic analytics
- **Premium** ($9/month) - Advanced analytics, bulk features, custom domains

## 🔒 Security

### Security Features
- JWT-based authentication
- Rate limiting on API endpoints
- CORS protection
- Input validation and sanitization
- HTTPS enforcement
- Security headers

### Best Practices
- Environment variables for secrets
- Regular dependency updates
- Input validation
- SQL injection prevention
- XSS protection

## 📈 Performance

### Optimization Features
- Code splitting and lazy loading
- Image optimization
- Caching strategies
- CDN for static assets
- Database query optimization

### Performance Metrics
- **Lighthouse Score**: 90+
- **Page Load Time**: < 2 seconds
- **Mobile Performance**: Optimized
- **SEO Score**: 95+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Documentation
- [Project Creation Guide](PROJECT_CREATION_GUIDE.md)
- [Deployment Guide](DEPLOYMENT_GUIDE.md)
- [Security Documentation](SECURITY.md)

### Useful Commands
```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run check            # Type checking

# Deployment
./deploy-production.sh   # Deploy to production
./setup-local.sh         # Setup local environment

# Monitoring
gcloud logs read --service=tinyyourl-api --region=us-central1
firebase hosting:log
```

### Useful URLs
- **Local Development**: http://localhost:5173
- **Production Site**: https://tinyyourl.com
- **Firebase Console**: https://console.firebase.google.com/project/linkvault-181c7
- **Supabase Dashboard**: https://app.supabase.com/project/epcqeqcqqzzpolymqflm
- **Google Cloud Console**: https://console.cloud.google.com/run

## 🎯 Roadmap

### Upcoming Features
- [ ] API rate limiting for free users
- [ ] Custom domain support
- [ ] Team collaboration features
- [ ] Advanced analytics exports
- [ ] Mobile app development
- [ ] Social media integration
- [ ] A/B testing capabilities

### Performance Improvements
- [ ] Edge caching optimization
- [ ] Database query optimization
- [ ] Image compression
- [ ] Bundle size reduction

---

**Built with ❤️ using modern web technologies**


