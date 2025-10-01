
import React from 'react';

const GalleryPage: React.FC = () => {
  const images = [
    "https://picsum.photos/seed/moneychanger1/600/400",
    "https://picsum.photos/seed/moneychanger2/600/400",
    "https://picsum.photos/seed/moneychanger3/600/400",
    "https://picsum.photos/seed/moneychanger4/600/400",
    "https://picsum.photos/seed/moneychanger5/600/400",
    "https://picsum.photos/seed/moneychanger6/600/400",
  ];

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center mb-8 text-brand-gold">Galeri Kami</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div key={index} className="overflow-hidden rounded-lg shadow-lg bg-slate-800 transform hover:scale-105 transition-transform duration-300">
            <img src={src} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover"/>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
