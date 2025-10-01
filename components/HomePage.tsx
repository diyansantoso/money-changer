
import React from 'react';
import CurrencyTable from './CurrencyTable';
import CurrencyCalculator from './CurrencyCalculator';
import type { Currency, Page } from '../types';

interface HomePageProps {
  currencies: Currency[];
  loading: boolean;
  setCurrentPage: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ currencies, loading, setCurrentPage }) => {
    const galleryImages = [
        "https://picsum.photos/seed/moneychanger1/600/400",
        "https://picsum.photos/seed/moneychanger2/600/400",
        "https://picsum.photos/seed/moneychanger3/600/400",
    ];

  return (
    <div className="space-y-16">
      <section className="text-center p-8 bg-slate-800 rounded-lg shadow-2xl animate-fade-in">
        <h2 className="text-4xl font-extrabold text-brand-gold mb-2">Kurs Terpercaya, Layanan Cepat</h2>
        <p className="text-lg text-gray-300">Temukan nilai tukar terbaik untuk kebutuhan Anda di GTG Money Changer.</p>
      </section>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="lg:col-span-2">
          <CurrencyTable currencies={currencies} loading={loading} />
        </div>
        <div>
          <CurrencyCalculator currencies={currencies} />
        </div>
      </div>

      <hr className="border-slate-700" />

      {/* About Us Snippet */}
      <section className="text-center animate-fade-in" style={{ animationDelay: '400ms' }}>
        <h2 className="text-3xl font-bold text-brand-gold mb-4">Tentang Kami</h2>
        <p className="max-w-3xl mx-auto text-gray-300 leading-relaxed">
            GTG Money Changer didirikan dengan misi untuk menyediakan layanan penukaran mata uang asing yang aman, cepat, dan terpercaya. Kami berkomitmen untuk selalu memberikan kurs terbaik dan pelayanan yang ramah serta profesional untuk setiap transaksi Anda.
        </p>
        <button 
            onClick={() => setCurrentPage('about')}
            className="mt-6 bg-brand-gold text-brand-blue font-bold py-2 px-6 rounded-md hover:bg-yellow-400 transition-colors duration-300"
        >
            Selengkapnya
        </button>
      </section>

      <hr className="border-slate-700" />

      {/* Gallery Snippet */}
      <section className="animate-fade-in" style={{ animationDelay: '600ms' }}>
        <h2 className="text-3xl font-bold text-center text-brand-gold mb-8">Galeri Kami</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {galleryImages.map((src, index) => (
                 <div key={index} className="overflow-hidden rounded-lg shadow-lg bg-slate-800 transform hover:scale-105 transition-transform duration-300">
                    <img src={src} alt={`Gallery image ${index + 1}`} className="w-full h-48 object-cover"/>
                </div>
            ))}
        </div>
        <div className="text-center mt-8">
            <button 
                onClick={() => setCurrentPage('gallery')}
                className="bg-transparent border-2 border-brand-gold text-brand-gold font-bold py-2 px-6 rounded-md hover:bg-brand-gold hover:text-brand-blue transition-colors duration-300"
            >
                Lihat Galeri Lengkap
            </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;