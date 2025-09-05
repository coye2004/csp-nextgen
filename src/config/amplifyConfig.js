// AWS Amplify Configuration
// This file contains the configuration for AWS Amplify with Microsoft Entra ID integration

const amplifyConfig = {
  Auth: {
    Cognito: {
      // These values will be provided by AWS Amplify CLI after running 'amplify add auth'
      userPoolId: process.env.REACT_APP_USER_POOL_ID || 'us-east-1_XXXXXXXXX',
      userPoolClientId: process.env.REACT_APP_USER_POOL_CLIENT_ID || 'your-client-id',
      identityPoolId: process.env.REACT_APP_IDENTITY_POOL_ID || 'us-east-1:your-identity-pool-id',
      loginWith: {
        oauth: {
          domain: process.env.REACT_APP_OAUTH_DOMAIN || 'your-domain.auth.us-east-1.amazoncognito.com',
          scopes: ['openid', 'email', 'profile'],
          redirectSignIn: [
            process.env.REACT_APP_REDIRECT_SIGN_IN || 'http://localhost:3000/',
            process.env.REACT_APP_REDIRECT_SIGN_IN_PROD || 'https://your-domain.amplifyapp.com/'
          ],
          redirectSignOut: [
            process.env.REACT_APP_REDIRECT_SIGN_OUT || 'http://localhost:3000/',
            process.env.REACT_APP_REDIRECT_SIGN_OUT_PROD || 'https://your-domain.amplifyapp.com/'
          ],
          responseType: 'code'
        },
        // Microsoft Entra ID configuration
        saml: {
          // These will be configured in the Amplify CLI
          metadata: process.env.REACT_APP_SAML_METADATA_URL || 'https://login.microsoftonline.com/your-tenant-id/federationmetadata/2007-06/federationmetadata.xml',
          // Or use OIDC instead of SAML
          oidc: {
            issuer: process.env.REACT_APP_OIDC_ISSUER || 'https://login.microsoftonline.com/your-tenant-id/v2.0',
            clientId: process.env.REACT_APP_OIDC_CLIENT_ID || 'your-entra-id-client-id',
            clientSecret: process.env.REACT_APP_OIDC_CLIENT_SECRET || 'your-entra-id-client-secret',
            scope: 'openid email profile',
            responseType: 'code'
          }
        }
      }
    }
  }
};

export { amplifyConfig };
