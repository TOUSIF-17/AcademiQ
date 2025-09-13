import React, { useState } from 'react';
import { Navigation } from './components/Navigation.jsx';
import { LandingPage } from './components/LandingPage.jsx';
import { Dashboard } from './components/Dashboard.jsx';
import { FacultyPage } from './components/FacultyPage.jsx';
import { RankingsPage } from './components/RankingsPage.jsx';
import { FeedbackPage } from './components/FeedbackPage.jsx';
import { AboutPage } from './components/AboutPage.jsx';
import { SignInModal } from './components/SignInModal.jsx';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  const handleOpenSignIn = () => {
    setShowSignInModal(true);
  };

  const handleCloseSignIn = () => {
    setShowSignInModal(false);
  };

  const handleSignIn = (email, password) => {
    // In a real app, you'd validate credentials with your backend
    console.log('Signing in with:', { email, password });
    
    // Mock user data - in real app this would come from your auth service
    setUserInfo({
      name: email.split('@')[0], // Simple name extraction from email
      email: email
    });
    
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleRegister = (email, password, name) => {
    // In a real app, you'd create the account with your backend
    console.log('Registering with:', { email, password, name });
    
    // Mock user data - in real app this would come from your auth service
    setUserInfo({
      name: name,
      email: email
    });
    
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setCurrentView('home');
    setUserInfo(null);
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  const renderCurrentView = () => {
    if (!isLoggedIn) {
      switch (currentView) {
        case 'about':
          return <AboutPage />;
        case 'home':
        default:
          return <LandingPage onSignIn={handleOpenSignIn} onLearnMore={() => handleNavigate('about')} />;
      }
    } else {
      switch (currentView) {
        case 'faculty':
          return <FacultyPage />;
        case 'rankings':
          return <RankingsPage />;
        case 'feedback':
          return <FeedbackPage />;
        case 'dashboard':
        default:
          return <Dashboard />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        isLoggedIn={isLoggedIn}
        onSignIn={handleOpenSignIn}
        onSignOut={handleSignOut}
        currentView={currentView}
        onNavigate={handleNavigate}
        userInfo={userInfo}
      />
      <main className="w-full">
        {renderCurrentView()}
      </main>
      
      <SignInModal
        isOpen={showSignInModal}
        onClose={handleCloseSignIn}
        onSignIn={handleSignIn}
        onRegister={handleRegister}
      />
    </div>
  );
}
