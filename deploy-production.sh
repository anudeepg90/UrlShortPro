#!/bin/bash

# TinyYOUrl Production Deployment Script
# This script deploys both frontend (Firebase) and backend (Cloud Run)

set -e

echo "🚀 Starting TinyYOUrl production deployment..."

# Check if required tools are installed
if ! command -v gcloud &> /dev/null; then
    echo "❌ Google Cloud CLI is not installed. Please install it first:"
    echo "brew install google-cloud-sdk"
    exit 1
fi

if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI is not installed. Please install it first:"
    echo "npm install -g firebase-tools"
    exit 1
fi

# Check if user is authenticated
if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" | grep -q .; then
    echo "❌ Not authenticated with Google Cloud. Please run:"
    echo "gcloud auth login"
    exit 1
fi

# Configuration
PROJECT_ID="linkvault-181c7"
SERVICE_NAME="tinyyourl-api"
REGION="us-central1"
DOMAIN="tinyyourl.com"

echo "📋 Project: $PROJECT_ID"
echo "🌍 Region: $REGION"
echo "🔧 Service: $SERVICE_NAME"
echo "🌐 Domain: $DOMAIN"

# Set the project
gcloud config set project $PROJECT_ID

# Step 1: Build the application
echo "🔨 Building application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the build errors and try again."
    exit 1
fi

echo "✅ Build completed successfully!"

# Step 2: Deploy Backend to Cloud Run
echo "🐳 Deploying backend to Cloud Run..."

# Build and push Docker image
echo "📦 Building Docker image..."
gcloud builds submit --tag gcr.io/$PROJECT_ID/$SERVICE_NAME

# Deploy to Cloud Run
echo "🚀 Deploying to Cloud Run..."
gcloud run deploy $SERVICE_NAME \
  --image gcr.io/$PROJECT_ID/$SERVICE_NAME \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --port 5173 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --set-env-vars NODE_ENV=production \
  --set-env-vars SUPABASE_URL=https://epcqeqcqqzzpolymqflm.supabase.co \
  --set-env-vars SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwY3FlcWNxcXp6cG9seW1xZmxtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIyNTkxODksImV4cCI6MjA2NzgzNTE4OX0.1eEibQkblIem4TkAIkh9afrHiqm1EOURw3hvUDMjbLw

# Get the service URL
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region=$REGION --format="value(status.url)")

echo "✅ Backend deployed successfully!"
echo "🔗 Backend URL: $SERVICE_URL"

# Step 3: Update frontend configuration
echo "⚙️ Updating frontend configuration..."

# Create production environment file
cat > .env.production << EOF
VITE_API_BASE_URL=$SERVICE_URL
VITE_SHORT_URL_DOMAIN=$DOMAIN
EOF

echo "✅ Frontend configuration updated!"

# Step 4: Deploy Frontend to Firebase
echo "🔥 Deploying frontend to Firebase..."

# Build for production
npm run build

# Deploy to Firebase
firebase deploy --only hosting:tinyyourl

echo "✅ Frontend deployed successfully!"

# Step 5: Test the deployment
echo "🧪 Testing deployment..."

# Wait a moment for deployment to propagate
sleep 10

# Test the API
echo "Testing API endpoint..."
API_RESPONSE=$(curl -s "$SERVICE_URL/api/health" || echo "API not responding")

if [[ $API_RESPONSE == *"ok"* ]] || [[ $API_RESPONSE == *"health"* ]]; then
    echo "✅ API is responding correctly"
else
    echo "⚠️ API might not be responding correctly. Response: $API_RESPONSE"
fi

# Test the frontend
echo "Testing frontend..."
FRONTEND_RESPONSE=$(curl -s "https://$DOMAIN" | grep -i "tinyyourl" | head -1 || echo "Frontend not responding")

if [[ $FRONTEND_RESPONSE == *"TinyYOUrl"* ]]; then
    echo "✅ Frontend is responding correctly"
else
    echo "⚠️ Frontend might not be responding correctly"
fi

echo ""
echo "🎉 Deployment completed successfully!"
echo ""
echo "📊 Deployment Summary:"
echo "   Backend URL: $SERVICE_URL"
echo "   Frontend URL: https://$DOMAIN"
echo "   API Health: $SERVICE_URL/api/health"
echo ""
echo "🔧 Next steps:"
echo "   1. Test all features on https://$DOMAIN"
echo "   2. Check analytics and monitoring"
echo "   3. Verify SSL certificates"
echo "   4. Test URL shortening functionality"
echo ""
echo "📈 Monitor your deployment:"
echo "   - Cloud Run Console: https://console.cloud.google.com/run"
echo "   - Firebase Console: https://console.firebase.google.com/project/$PROJECT_ID"
echo "   - Supabase Dashboard: https://app.supabase.com/project/epcqeqcqqzzpolymqflm" 