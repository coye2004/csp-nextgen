#!/bin/bash

# CSP NextGen POC - Quick Setup Script
# This script helps you set up the project quickly

echo "🚀 Setting up CSP NextGen POC with AWS Amplify + Microsoft Entra ID"
echo "=================================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI is not installed. Please install AWS CLI first."
    exit 1
fi

# Check if Amplify CLI is installed
if ! command -v amplify &> /dev/null; then
    echo "📦 Installing AWS Amplify CLI..."
    npm install -g @aws-amplify/cli
fi

echo "✅ Prerequisites check passed"

# Install dependencies
echo "📦 Installing project dependencies..."
npm install

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.local .env
    echo "⚠️  Please update .env with your actual configuration values"
fi

echo ""
echo "🎉 Setup complete! Next steps:"
echo "1. Configure AWS Amplify CLI: amplify configure"
echo "2. Initialize Amplify project: amplify init"
echo "3. Add authentication: amplify add auth"
echo "4. Deploy: amplify push"
echo "5. Start the app: npm start"
echo ""
echo "📚 See SETUP_GUIDE.md for detailed instructions"
echo "📚 See README.md for project overview"
