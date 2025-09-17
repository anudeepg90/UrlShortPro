#!/bin/bash

# TinyYOUrl Local Development Setup Script
# This script sets up your local development environment

set -e

echo "🚀 Setting up TinyYOUrl local development environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Installing..."
    if ! command -v brew &> /dev/null; then
        echo "Installing Homebrew first..."
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
        eval "$(/opt/homebrew/bin/brew shellenv)"
    fi
    brew install node
    echo "✅ Node.js installed successfully!"
else
    echo "✅ Node.js is already installed: $(node --version)"
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js first."
    exit 1
else
    echo "✅ npm is installed: $(npm --version)"
fi

# Install project dependencies
echo "📦 Installing project dependencies..."
npm install

# Create environment file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "⚙️ Creating local environment file..."
    cat > .env.local << EOF
# Supabase Configuration
SUPABASE_URL=https://epcqeqcqqzzpolymqflm.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwY3FlcWNxcXp6cG9seW1xZmxtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIyNTkxODksImV4cCI6MjA2NzgzNTE4OX0.1eEibQkblIem4TkAIkh9afrHiqm1EOURw3hvUDMjbLw

# JWT Secret (for authentication)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Session Secret
SESSION_SECRET=your-session-secret-here-change-this-in-production

# Frontend Environment Variables
VITE_API_BASE_URL=http://localhost:5173
VITE_SHORT_URL_DOMAIN=localhost:5173

# Database Configuration (for direct PostgreSQL connection)
# You'll need to get this from your Supabase dashboard
DATABASE_URL=postgresql://postgres.epcqeqcqqzzpolymqflm:[YOUR_DB_PASSWORD]@aws-0-us-west-1.pooler.supabase.com:6543/postgres

# Stripe Configuration (for payments)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here

# Google Analytics
GOOGLE_ANALYTICS_ID=G-3G3D8D6MRE

# Monetag Configuration
MONETAG_ID=4d425e55aaea0c38b5cd2c40b46d822b
EOF
    echo "✅ Local environment file created!"
else
    echo "✅ Local environment file already exists"
fi

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "🔥 Installing Firebase CLI..."
    npm install -g firebase-tools
    echo "✅ Firebase CLI installed!"
else
    echo "✅ Firebase CLI is already installed: $(firebase --version)"
fi

# Check if Google Cloud CLI is installed
if ! command -v gcloud &> /dev/null; then
    echo "☁️ Installing Google Cloud CLI..."
    brew install google-cloud-sdk
    echo "✅ Google Cloud CLI installed!"
    echo "📝 Please run 'gcloud auth login' to authenticate with Google Cloud"
else
    echo "✅ Google Cloud CLI is already installed: $(gcloud --version | head -1)"
fi

echo ""
echo "🎉 Local development environment setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Start the development server: npm run dev"
echo "   2. Open http://localhost:5173 in your browser"
echo "   3. Test the application locally"
echo ""
echo "🚀 To deploy to production:"
echo "   1. Authenticate with Google Cloud: gcloud auth login"
echo "   2. Authenticate with Firebase: firebase login"
echo "   3. Run deployment: ./deploy-production.sh"
echo ""
echo "📚 Useful commands:"
echo "   - Start dev server: npm run dev"
echo "   - Build for production: npm run build"
echo "   - Deploy to production: ./deploy-production.sh"
echo "   - View logs: gcloud logs read --service=tinyyourl-api --region=us-central1"
echo ""
echo "🔗 Useful URLs:"
echo "   - Local development: http://localhost:5173"
echo "   - Production site: https://tinyyourl.com"
echo "   - Firebase Console: https://console.firebase.google.com/project/linkvault-181c7"
echo "   - Supabase Dashboard: https://app.supabase.com/project/epcqeqcqqzzpolymqflm"


