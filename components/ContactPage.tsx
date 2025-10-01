
import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 text-brand-gold">Hubungi Kami</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-slate-800 p-8 rounded-lg shadow-2xl">
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-white">Alamat Kantor</h3>
            <p className="text-gray-400 mt-1">Jl. Keuangan No. 123, Jakarta Pusat, Indonesia</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Email</h3>
            <p className="text-gray-400 mt-1">info@gtgmoneychanger.com</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Telepon</h3>
            <p className="text-gray-400 mt-1">(021) 1234-5678</p>
          </div>
           <div>
            <h3 className="text-xl font-semibold text-white">Jam Operasional</h3>
            <p className="text-gray-400 mt-1">Senin - Jumat: 09:00 - 17:00</p>
             <p className="text-gray-400">Sabtu: 09:00 - 14:00</p>
          </div>
        </div>

        <div>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nama</label>
              <input type="text" id="name" className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white focus:ring-brand-gold focus:border-brand-gold" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
              <input type="email" id="email" className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white focus:ring-brand-gold focus:border-brand-gold" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300">Pesan</label>
              <textarea id="message" rows={4} className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white focus:ring-brand-gold focus:border-brand-gold"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-brand-gold text-brand-blue font-bold py-2 px-4 rounded-md hover:bg-yellow-400 transition-colors duration-300">
                Kirim Pesan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
