import React from 'react';
import { useAuthenticator } from '@aws-amplify/ui-react';

const Header = () => {
  const { user, signOut } = useAuthenticator();

  return (
    <header className="header">
      <div className="container">
        <h1>CSP NextGen POC</h1>
        {user && (
          <div style={{ textAlign: 'right', marginTop: '10px' }}>
            <span style={{ marginRight: '20px' }}>
              Welcome, {user.signInDetails?.loginId || user.username || 'User'}
            </span>
            <button 
              className="button" 
              onClick={signOut}
              style={{ 
                backgroundColor: 'transparent', 
                border: '1px solid white',
                fontSize: '14px',
                padding: '8px 16px'
              }}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
