import React from 'react';
import { useApp } from '@/contexts/AppContext';
import Navbar from './Navbar';
import HomePage from './HomePage';
import PlaydateDiscovery from './PlaydateDiscovery';
import CommunityFeed from './CommunityFeed';
import MessagingSystem from './MessagingSystem';
import ProfilePage from './ProfilePage';
import CreditDashboard from './CreditDashboard';
import SafetyCenter from './SafetyCenter';
import PricingPage from './PricingPage';
import Footer from './Footer';
import AuthModal from './AuthModal';
import PlaydateDetail from './PlaydateDetail';
import CreatePlaydate from './CreatePlaydate';
import ParentDetailModal from './ParentDetailModal';

export default function AppLayout() {
  const { currentView, isAuthenticated, setShowAuthModal, setAuthMode } = useApp();

  const renderView = () => {
    // Auth-required views redirect to login
    if (['profile', 'messages', 'credits'].includes(currentView) && !isAuthenticated) {
      return (
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 font-[Poppins] mb-2">Sign In Required</h2>
          <p className="text-gray-500 mb-6">Please sign in to access this feature.</p>
          <button
            onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Sign In
          </button>
        </div>
      );
    }

    switch (currentView) {
      case 'home': return <HomePage />;
      case 'discover': return <PlaydateDiscovery />;
      case 'community': return <CommunityFeed />;
      case 'messages': return <MessagingSystem />;
      case 'profile': return <ProfilePage />;
      case 'credits': return <CreditDashboard />;
      case 'safety': return <SafetyCenter />;
      case 'pricing': return <PricingPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        {renderView()}
      </main>
      <Footer />

      {/* Modals */}
      <AuthModal />
      <PlaydateDetail />
      <CreatePlaydate />
      <ParentDetailModal />
    </div>
  );
}
