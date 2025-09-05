# CSP NextGen POC - AWS Amplify with Microsoft Entra ID

This project demonstrates the integration of AWS Amplify authentication with Microsoft Entra ID (formerly Azure AD) for Single Sign-On (SSO).

## Features

- ✅ AWS Amplify Authentication
- ✅ Microsoft Entra ID Integration
- ✅ OAuth/OIDC Authentication Flow
- ✅ Protected Routes
- ✅ User Information Display
- ✅ Modern React UI with Amplify UI Components

## Prerequisites

Before you begin, ensure you have the following:

1. **Node.js** (v16 or later)
2. **AWS CLI** configured with appropriate permissions
3. **AWS Amplify CLI** installed globally
4. **Microsoft Entra ID tenant** with admin access
5. **Git** for version control

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Install AWS Amplify CLI

```bash
npm install -g @aws-amplify/cli
```

### 3. Configure AWS Amplify CLI

```bash
amplify configure
```

Follow the prompts to:
- Sign in to your AWS account
- Create a new IAM user or use an existing one
- Configure the user with appropriate permissions

### 4. Initialize Amplify Project

```bash
amplify init
```

When prompted:
- Choose your default editor
- Choose the type of app: **JavaScript**
- Choose the framework: **React**
- Choose the source directory: **src**
- Choose the distribution directory: **build**
- Choose the build command: **npm run build**
- Choose the start command: **npm start**
- Choose the AWS profile: **default** (or your configured profile)

### 5. Add Authentication

```bash
amplify add auth
```

When prompted:
- Choose the authentication method: **Federated Identity Provider**
- Choose the identity provider: **OIDC** (for Microsoft Entra ID)
- Enter the OIDC issuer URL: `https://login.microsoftonline.com/YOUR_TENANT_ID/v2.0`
- Enter the OIDC client ID: (your Entra ID app registration client ID)
- Enter the OIDC client secret: (your Entra ID app registration client secret)
- Enter the OIDC scopes: `openid email profile`
- Choose the redirect URLs for development: `http://localhost:3000/`
- Choose the redirect URLs for production: `https://your-domain.amplifyapp.com/`

### 6. Deploy Authentication

```bash
amplify push
```

This will create the necessary AWS resources and update your configuration.

### 7. Configure Microsoft Entra ID

#### Create App Registration in Entra ID:

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** > **App registrations**
3. Click **New registration**
4. Enter a name: `CSP NextGen POC`
5. Choose **Accounts in this organizational directory only**
6. Set redirect URI: `https://your-cognito-domain.auth.us-east-1.amazoncognito.com/oauth2/idpresponse`
7. Click **Register**

#### Configure App Registration:

1. Note down the **Application (client) ID** and **Directory (tenant) ID**
2. Go to **Certificates & secrets** > **New client secret**
3. Create a secret and note it down
4. Go to **Authentication** > **Advanced settings**
5. Enable **Allow public client flows**
6. Add redirect URIs:
   - `https://your-cognito-domain.auth.us-east-1.amazoncognito.com/oauth2/idpresponse`
   - `http://localhost:3000/` (for development)

#### Configure API Permissions:

1. Go to **API permissions**
2. Add permissions for:
   - Microsoft Graph > User.Read
   - Microsoft Graph > email
   - Microsoft Graph > profile

### 8. Update Environment Variables

Copy the generated configuration from the Amplify CLI output to your `.env` file:

```bash
# Update .env with the values from amplify push output
REACT_APP_USER_POOL_ID=us-east-1_XXXXXXXXX
REACT_APP_USER_POOL_CLIENT_ID=your-cognito-client-id
REACT_APP_IDENTITY_POOL_ID=us-east-1:your-identity-pool-id
REACT_APP_OAUTH_DOMAIN=your-domain.auth.us-east-1.amazoncognito.com
```

### 9. Start the Application

```bash
npm start
```

The application will open at `http://localhost:3000` and you should see the Microsoft Entra ID login page.

## Project Structure

```
src/
├── components/
│   ├── Dashboard.js          # Main dashboard component
│   ├── Header.js            # Application header
│   └── ProtectedRoute.js    # Route protection wrapper
├── config/
│   └── amplifyConfig.js     # Amplify configuration
├── App.js                   # Main application component
├── index.js                 # Application entry point
└── index.css               # Global styles
```

## Key Components

### Authentication Flow

1. User clicks "Sign In"
2. Redirected to Microsoft Entra ID login
3. User authenticates with Entra ID
4. Entra ID redirects back to Cognito
5. Cognito exchanges the authorization code for tokens
6. User is authenticated and redirected to the dashboard

### Protected Routes

The application uses the `ProtectedRoute` component to ensure only authenticated users can access the dashboard.

### User Information

The dashboard displays user information retrieved from both Cognito and Entra ID, including:
- Email address
- Display name
- Username
- User ID
- Authentication status

## Deployment

### Deploy to AWS Amplify Hosting

```bash
amplify add hosting
amplify publish
```

### Environment Variables for Production

Update the production redirect URLs in your Entra ID app registration and Amplify configuration to match your deployed domain.

## Troubleshooting

### Common Issues

1. **Redirect URI Mismatch**: Ensure the redirect URIs in Entra ID match exactly with your Cognito domain
2. **CORS Issues**: Make sure your Entra ID app registration allows the correct origins
3. **Token Exchange Issues**: Verify that the client secret is correctly configured
4. **Scope Issues**: Ensure the requested scopes are granted in Entra ID

### Debug Mode

Enable debug logging by adding to your `.env`:

```bash
REACT_APP_DEBUG=true
```

## Security Considerations

1. **Client Secrets**: Never commit client secrets to version control
2. **HTTPS**: Always use HTTPS in production
3. **Token Storage**: Amplify handles secure token storage automatically
4. **CORS**: Configure appropriate CORS policies
5. **Redirect URIs**: Use specific redirect URIs, avoid wildcards

## Support

For issues related to:
- **AWS Amplify**: Check the [Amplify Documentation](https://docs.amplify.aws/)
- **Microsoft Entra ID**: Check the [Microsoft Identity Platform Documentation](https://docs.microsoft.com/en-us/azure/active-directory/develop/)
- **This Project**: Create an issue in the project repository

## License

This project is for demonstration purposes. Please ensure compliance with your organization's policies and applicable licenses.
