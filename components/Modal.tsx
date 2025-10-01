
import React, { useState, useEffect } from 'react';
import type { Currency } from '../types';

interface ModalProps {
  currency: Currency | null;
  onSave: (currency: Omit<Currency, 'id'> | Currency) => void;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ currency, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    buy: '',
    sell: '',
  });

  useEffect(() => {
    if (currency) {
      setFormData({
        code: currency.code,
        name: currency.name,
        buy: String(currency.buy),
        sell: String(currency.sell),
      });
    } else {
        setFormData({ code: '', name: '', buy: '', sell: '' });
    }
  }, [currency]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const buy = parseFloat(formData.buy);
    const sell = parseFloat(formData.sell);
    if (isNaN(buy) || isNaN(sell)) {
      alert("Buy and Sell prices must be numbers.");
      return;
    }

    const saveData = {
        code: formData.code.toUpperCase(),
        name: formData.name,
        buy,
        sell,
    };

    if (currency) {
      onSave({ ...saveData, id: currency.id });
    } else {
      onSave(saveData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-brand-gold">{currency ? 'Edit Currency' : 'Add Currency'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-gray-300">Currency Code (e.g., USD)</label>
            <input type="text" name="code" value={formData.code} onChange={handleChange} required maxLength={3} className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white" />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">Currency Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white" />
          </div>
          <div>
            <label htmlFor="buy" className="block text-sm font-medium text-gray-300">Buy Price (in IDR)</label>
            <input type="text" name="buy" value={formData.buy} onChange={handleChange} required className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white" />
          </div>
          <div>
            <label htmlFor="sell" className="block text-sm font-medium text-gray-300">Sell Price (in IDR)</label>
            <input type="text" name="sell" value={formData.sell} onChange={handleChange} required className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white" />
          </div>
          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="bg-slate-600 text-white py-2 px-4 rounded-md hover:bg-slate-500 transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-brand-gold text-brand-blue font-bold py-2 px-4 rounded-md hover:bg-yellow-400 transition-colors">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
