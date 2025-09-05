import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Amplify } from 'aws-amplify';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';

import { amplifyConfig } from './config/amplifyConfig';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';

// Configure Amplify
Amplify.configure(amplifyConfig);

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="container">
          <Routes>
            <Route 
              path="/" 
              element={
                <Authenticator>
                  {({ signOut, user }) => (
                    <ProtectedRoute>
                      <Dashboard user={user} signOut={signOut} />
                    </ProtectedRoute>
                  )}
                </Authenticator>
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
