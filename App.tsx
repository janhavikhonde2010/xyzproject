
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import FeaturesPage from './pages/FeaturesPage';
import SolutionsPage from './pages/SolutionsPage';
import PartnerPage from './pages/PartnerPage';
import IntegrationsPage from './pages/IntegrationsPage';
import HelpPage from './pages/HelpPage';
import DemoPage from './pages/DemoPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

export type Page = 
  | 'Home' | 'Pricing' | 'Features' | 'Solutions' 
  | 'Partner' | 'Integrations' | 'Help' | 'Demo'
  | 'Login' | 'SignUp' | 'Solutions/Marketing' | 'Solutions/Sales'
  | 'Solutions/Support' | 'Solutions/Agencies' | 'Solutions/Education'
  | 'Solutions/Healthcare' | 'Solutions/Ecommerce' | 'Partner/Apply'
  | 'Partner/Affiliate' | 'Integrations/All';

const WhatsAppButton: React.FC = () => {
    return (
        <a 
            href="https://wa.me/1234567890" // Placeholder number
            target="_blank" 
            rel="noopener noreferrer" 
            className="fixed bottom-6 right-6 bg-[#25D366] w-16 h-16 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform z-50"
            aria-label="Chat on WhatsApp"
        >
            <img src="/button-chat-2.svg" alt="WhatsApp Chat" className="w-8 h-8" />
        </a>
    );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Home');

  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <HomePage />;
      case 'Pricing':
        return <PricingPage />;
      case 'Features':
        return <FeaturesPage />;
      case 'Solutions':
        return <SolutionsPage />;
      case 'Partner':
        return <PartnerPage />;
      case 'Integrations':
        return <IntegrationsPage />;
      case 'Help':
        return <HelpPage />;
      case 'Demo':
        return <DemoPage />;
      case 'Login':
        return <LoginPage onNavigate={setCurrentPage}/>;
      case 'SignUp':
        return <SignupPage onNavigate={setCurrentPage}/>;
      default:
        return <HomePage />;
    }
  };

  return (
    <div 
      className="text-slate-800 overflow-x-hidden"
      style={{ background: 'linear-gradient(135deg, #D4F9E6, #B7E4C7)' }}
    >
      <Header onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
      <WhatsAppButton />
    </div>
  );
};

export default App;