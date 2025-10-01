
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import GalleryPage from './components/GalleryPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import AdminPanel from './components/AdminPanel';
import LoginPage from './components/LoginPage';
import { useCurrencyData } from './hooks/useCurrencyData';
import { useAuth } from './hooks/useAuth';
import type { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const currencyData = useCurrencyData();
  const auth = useAuth();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage currencies={currencyData.currencies} loading={currencyData.loading} setCurrentPage={setCurrentPage} />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin':
        return auth.isAuthenticated ? (
          <AdminPanel currencyData={currencyData} auth={auth} />
        ) : (
          <LoginPage onLogin={auth.login} />
        );
      default:
        return <HomePage currencies={currencyData.currencies} loading={currencyData.loading} setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-900">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;