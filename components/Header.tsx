
import React, { useState } from 'react';
import type { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavLink: React.FC<{
  pageName: Page;
  currentPage: Page;
  onClick: (page: Page) => void;
  children: React.ReactNode;
  isMobile?: boolean;
}> = ({ pageName, currentPage, onClick, children, isMobile = false }) => {
  const isActive = currentPage === pageName;
  const baseClasses = 'font-medium transition-colors duration-300';
  const mobileClasses = `block px-3 py-2 rounded-md text-base ${isActive ? 'bg-brand-gold text-brand-blue' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`;
  const desktopClasses = `px-3 py-2 rounded-md text-sm ${isActive ? 'bg-brand-gold text-brand-blue' : 'text-gray-300 hover:bg-slate-700 hover:text-white'}`;
  
  return (
    <button
      onClick={() => onClick(pageName)}
      className={`${baseClasses} ${isMobile ? mobileClasses : desktopClasses}`}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavClick = (page: Page) => {
        setCurrentPage(page);
        setIsMenuOpen(false);
    }

    const navItems: { page: Page; label: string }[] = [
        { page: 'home', label: 'Home' },
        { page: 'gallery', label: 'Gallery' },
        { page: 'about', label: 'About' },
        { page: 'contact', label: 'Contact' },
    ];

  return (
    <header className="bg-brand-blue shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
                <button onClick={() => handleNavClick('home')} className="text-2xl font-bold text-brand-gold text-left">
                    GTG MONEY CHANGER
                </button>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map(item => (
                    <NavLink key={item.page} pageName={item.page} currentPage={currentPage} onClick={handleNavClick}>
                        {item.label}
                    </NavLink>
                ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-brand-blue">
             {navItems.map(item => (
                <NavLink key={item.page} pageName={item.page} currentPage={currentPage} onClick={handleNavClick} isMobile>
                    {item.label}
                </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
