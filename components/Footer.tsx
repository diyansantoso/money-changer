
import React from 'react';
import type { Page } from '../types';

interface FooterProps {
    setCurrentPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-brand-blue mt-12">
      <div className="container mx-auto py-6 px-4 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} GTG Money Changer. All Rights Reserved.</p>
        <div className="mt-2">
            <button 
                onClick={() => setCurrentPage('admin')}
                className="text-xs text-slate-500 hover:text-brand-gold transition-colors"
                aria-label="Go to Admin Panel"
            >
                Admin Panel
            </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
