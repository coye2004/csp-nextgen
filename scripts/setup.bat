@echo off
REM CSP NextGen POC - Quick Setup Script for Windows
REM This script helps you set up the project quickly

echo 🚀 Setting up CSP NextGen POC with AWS Amplify + Microsoft Entra ID
echo ==================================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    pause
    exit /b 1
)

REM Check if AWS CLI is installed
aws --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ AWS CLI is not installed. Please install AWS CLI first.
    pause
    exit /b 1
)

REM Check if Amplify CLI is installed
amplify --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing AWS Amplify CLI...
    npm install -g @aws-amplify/cli
)

echo ✅ Prerequisites check passed

REM Install dependencies
echo 📦 Installing project dependencies...
npm install

REM Check if .env file exists
if not exist .env (
    echo 📝 Creating .env file from template...
    copy env.local .env
    echo ⚠️  Please update .env with your actual configuration values
)

echo.
echo 🎉 Setup complete! Next steps:
echo 1. Configure AWS Amplify CLI: amplify configure
echo 2. Initialize Amplify project: amplify init
echo 3. Add authentication: amplify add auth
echo 4. Deploy: amplify push
echo 5. Start the app: npm start
echo.
echo 📚 See SETUP_GUIDE.md for detailed instructions
echo 📚 See README.md for project overview
pause
