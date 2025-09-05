# Microsoft Entra ID + AWS Amplify Setup Guide

This guide provides step-by-step instructions for integrating Microsoft Entra ID with AWS Amplify for authentication.

## Prerequisites

- AWS Account with appropriate permissions
- Microsoft Entra ID tenant with admin access
- Node.js 16+ installed
- AWS CLI configured
- AWS Amplify CLI installed

## Step 1: Microsoft Entra ID Configuration

### 1.1 Create App Registration

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** > **App registrations**
3. Click **New registration**
4. Fill in the details:
   - **Name**: `CSP NextGen POC`
   - **Supported account types**: `Accounts in this organizational directory only`
   - **Redirect URI**: Leave blank for now (we'll add this later)
5. Click **Register**

### 1.2 Configure Authentication

1. In your app registration, go to **Authentication**
2. Click **Add a platform** > **Web**
3. Add redirect URIs:
   - `http://localhost:3000/` (for development)
   - `https://your-cognito-domain.auth.us-east-1.amazoncognito.com/oauth2/idpresponse` (will be provided by Amplify)
4. Under **Advanced settings**:
   - Enable **Allow public client flows**
5. Click **Save**

### 1.3 Create Client Secret

1. Go to **Certificates & secrets**
2. Click **New client secret**
3. Add a description: `Amplify Integration`
4. Choose expiration: `24 months` (or as per your policy)
5. Click **Add**
6. **Important**: Copy the secret value immediately (it won't be shown again)

### 1.4 Configure API Permissions

1. Go to **API permissions**
2. Click **Add a permission**
3. Select **Microsoft Graph**
4. Choose **Delegated permissions**
5. Add the following permissions:
   - `User.Read`
   - `email`
   - `profile`
6. Click **Add permissions**
7. Click **Grant admin consent** (if you have admin rights)

### 1.5 Note Down Configuration Values

From your app registration, note down:
- **Application (client) ID**
- **Directory (tenant) ID**
- **Client secret** (from step 1.3)

## Step 2: AWS Amplify Setup

### 2.1 Install Amplify CLI

```bash
npm install -g @aws-amplify/cli
```

### 2.2 Configure Amplify CLI

```bash
amplify configure
```

Follow the prompts to set up your AWS credentials.

### 2.3 Initialize Amplify Project

```bash
amplify init
```

When prompted:
- **Project name**: `csp-nextgen-poc`
- **Environment**: `dev`
- **Default editor**: Your preferred editor
- **App type**: `javascript`
- **Framework**: `react`
- **Source directory**: `src`
- **Distribution directory**: `build`
- **Build command**: `npm run build`
- **Start command**: `npm start`
- **AWS profile**: `default`

### 2.4 Add Authentication

```bash
amplify add auth
```

When prompted:
- **Select the authentication/authorization services**: `User Sign-Up, Sign-In, connected with AWS IAM controls`
- **Allow unauthenticated logins**: `No`
- **Select the authentication flows**: `ALLOW_USER_SRP_AUTH, ALLOW_USER_PASSWORD_AUTH, ALLOW_REFRESH_TOKEN_AUTH`
- **Do you want to enable 3rd party authentication providers**: `Yes`
- **Select the third party identity providers**: `OIDC`
- **Enter the OIDC issuer URL**: `https://login.microsoftonline.com/YOUR_TENANT_ID/v2.0`
- **Enter the OIDC client ID**: (your Entra ID client ID from step 1.5)
- **Enter the OIDC client secret**: (your Entra ID client secret from step 1.5)
- **Enter the OIDC scopes**: `openid email profile`
- **Enter the redirect signin URI**: `http://localhost:3000/`
- **Enter the redirect signout URI**: `http://localhost:3000/`

### 2.5 Deploy Authentication

```bash
amplify push
```

This will create the Cognito User Pool and Identity Pool with OIDC integration.

### 2.6 Update Entra ID Redirect URI

After `amplify push` completes, you'll see output like:
```
OIDC Domain: https://your-domain.auth.us-east-1.amazoncognito.com
```

1. Go back to your Entra ID app registration
2. Go to **Authentication**
3. Add the redirect URI: `https://your-domain.auth.us-east-1.amazoncognito.com/oauth2/idpresponse`

## Step 3: Environment Configuration

### 3.1 Update Environment Variables

After `amplify push`, copy the generated configuration to your `.env` file:

```bash
# From amplify push output
REACT_APP_USER_POOL_ID=us-east-1_XXXXXXXXX
REACT_APP_USER_POOL_CLIENT_ID=your-cognito-client-id
REACT_APP_IDENTITY_POOL_ID=us-east-1:your-identity-pool-id
REACT_APP_OAUTH_DOMAIN=your-domain.auth.us-east-1.amazoncognito.com

# Your Entra ID configuration
REACT_APP_OIDC_ISSUER=https://login.microsoftonline.com/your-tenant-id/v2.0
REACT_APP_OIDC_CLIENT_ID=your-entra-id-client-id
REACT_APP_OIDC_CLIENT_SECRET=your-entra-id-client-secret
```

### 3.2 Install Dependencies

```bash
npm install
```

## Step 4: Test the Integration

### 4.1 Start the Application

```bash
npm start
```

### 4.2 Test Authentication Flow

1. Open `http://localhost:3000`
2. You should see the Microsoft Entra ID login page
3. Sign in with your Entra ID credentials
4. You should be redirected back to the application dashboard
5. Verify that user information is displayed correctly

## Step 5: Production Deployment

### 5.1 Add Hosting

```bash
amplify add hosting
```

Choose **Amazon CloudFront and S3** for production hosting.

### 5.2 Update Production Redirect URIs

1. Get your production domain from Amplify
2. Update Entra ID app registration with production redirect URI
3. Update Amplify auth configuration with production redirect URI

### 5.3 Deploy

```bash
amplify publish
```

## Troubleshooting

### Common Issues

1. **"Invalid redirect URI"**
   - Ensure redirect URIs in Entra ID match exactly with Cognito domain
   - Check for trailing slashes and protocol (https vs http)

2. **"Client authentication failed"**
   - Verify client secret is correct
   - Check if client secret has expired

3. **"Insufficient privileges"**
   - Ensure API permissions are granted
   - Check if admin consent is required

4. **CORS errors**
   - Verify allowed origins in Entra ID app registration
   - Check browser console for specific CORS errors

### Debug Mode

Enable debug logging by adding to your `.env`:

```bash
REACT_APP_DEBUG=true
```

### Useful Commands

```bash
# Check Amplify status
amplify status

# View logs
amplify logs

# Update auth configuration
amplify update auth

# Remove and re-add auth (if needed)
amplify remove auth
amplify add auth
```

## Security Best Practices

1. **Environment Variables**: Never commit secrets to version control
2. **HTTPS**: Always use HTTPS in production
3. **Token Storage**: Amplify handles secure token storage
4. **Redirect URIs**: Use specific URIs, avoid wildcards
5. **Client Secrets**: Rotate secrets regularly
6. **Permissions**: Follow principle of least privilege

## Next Steps

- Implement role-based access control
- Add multi-factor authentication
- Set up user provisioning
- Configure conditional access policies
- Implement audit logging
