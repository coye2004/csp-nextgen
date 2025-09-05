import React from 'react';
import { useAuthenticator } from '@aws-amplify/ui-react';

const ProtectedRoute = ({ children }) => {
  const { authStatus } = useAuthenticator();

  if (authStatus === 'configuring') {
    return (
      <div className="container">
        <div className="card">
          <h2>Loading...</h2>
          <p>Configuring authentication...</p>
        </div>
      </div>
    );
  }

  if (authStatus === 'unauthenticated') {
    return (
      <div className="container">
        <div className="card">
          <h2>Authentication Required</h2>
          <p>Please sign in to access this application.</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
