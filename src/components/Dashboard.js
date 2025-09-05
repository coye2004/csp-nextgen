import React, { useState, useEffect } from 'react';
import { useAuthenticator } from '@aws-amplify/ui-react';
import { fetchUserAttributes } from 'aws-amplify/auth';

const Dashboard = ({ user, signOut }) => {
  const { authStatus } = useAuthenticator();
  const [userAttributes, setUserAttributes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUserAttributes = async () => {
      try {
        if (authStatus === 'authenticated') {
          const attributes = await fetchUserAttributes();
          setUserAttributes(attributes);
        }
      } catch (err) {
        console.error('Error fetching user attributes:', err);
        setError('Failed to load user information');
      } finally {
        setLoading(false);
      }
    };

    loadUserAttributes();
  }, [authStatus]);

  if (loading) {
    return (
      <div className="card">
        <h2>Loading Dashboard...</h2>
        <p>Please wait while we load your information.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="error">{error}</div>
        <button className="button" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h2>Welcome to CSP NextGen POC</h2>
        <p>You have successfully authenticated with Microsoft Entra ID through AWS Amplify!</p>
      </div>

      <div className="card">
        <h3>User Information</h3>
        {userAttributes && (
          <div>
            <p><strong>Email:</strong> {userAttributes.email || 'Not available'}</p>
            <p><strong>Name:</strong> {userAttributes.name || userAttributes.given_name + ' ' + userAttributes.family_name || 'Not available'}</p>
            <p><strong>Username:</strong> {user.username || 'Not available'}</p>
            <p><strong>User ID:</strong> {user.userId || 'Not available'}</p>
            <p><strong>Authentication Status:</strong> {authStatus}</p>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Available Actions</h3>
        <button className="button" onClick={signOut}>
          Sign Out
        </button>
        <button 
          className="button" 
          onClick={() => {
            console.log('User object:', user);
            console.log('User attributes:', userAttributes);
          }}
        >
          Log User Data (Check Console)
        </button>
      </div>

      <div className="card">
        <h3>Integration Status</h3>
        <div className="success">
          ✅ AWS Amplify Authentication: Configured<br/>
          ✅ Microsoft Entra ID Integration: Active<br/>
          ✅ OAuth/OIDC Flow: Working<br/>
          ✅ Protected Routes: Secured
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
