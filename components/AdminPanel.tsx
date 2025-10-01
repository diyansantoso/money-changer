
import React, { useState } from 'react';
import type { Currency, CurrencyDataHook, AuthHook } from '../types';
import Modal from './Modal';

interface AdminPanelProps {
  currencyData: CurrencyDataHook;
  auth: AuthHook;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ currencyData, auth }) => {
  const { currencies, addCurrency, updateCurrency, deleteCurrency, loading } = currencyData;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCurrency, setEditingCurrency] = useState<Currency | null>(null);

  // State for changing credentials
  const [newUsername, setNewUsername] = useState(auth.getCurrentUser());
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [credentialMessage, setCredentialMessage] = useState('');


  const handleOpenModalForAdd = () => {
    setEditingCurrency(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (currency: Currency) => {
    setEditingCurrency(currency);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCurrency(null);
  };

  const handleSave = (currency: Omit<Currency, 'id'> | Currency) => {
    if ('id' in currency) {
      updateCurrency(currency);
    } else {
      addCurrency(currency);
    }
    handleCloseModal();
  };

  const handleCredentialChange = (e: React.FormEvent) => {
      e.preventDefault();
      if (newPassword !== confirmPassword) {
          setCredentialMessage('Passwords do not match.');
          return;
      }
      if (!newPassword) {
          setCredentialMessage('Password cannot be empty.');
          return;
      }
      auth.updateCredentials(newUsername, newPassword);
      setCredentialMessage('Credentials updated successfully!');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setCredentialMessage(''), 3000);
  }
  
  return (
    <div className="space-y-8">
        {/* Currency Management Panel */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-2xl">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
            <h2 className="text-2xl font-bold text-brand-gold">Manage Currencies</h2>
            <div className="flex items-center gap-4">
            <button
                onClick={handleOpenModalForAdd}
                className="bg-brand-gold text-brand-blue font-bold py-2 px-4 rounded-md hover:bg-yellow-400 transition-colors duration-300"
            >
                Add New Currency
            </button>
            <button
                onClick={auth.logout}
                className="bg-red-600 text-white font-bold py-2 px-4 rounded-md hover:bg-red-500 transition-colors duration-300"
            >
                Logout
            </button>
            </div>
        </div>

        {loading ? <p>Loading data...</p> : (
            <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
                <thead className="bg-slate-700">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Code</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Buy</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Sell</th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                </tr>
                </thead>
                <tbody className="bg-slate-800 divide-y divide-slate-700">
                {currencies.map(currency => (
                    <tr key={currency.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{currency.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{currency.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-emerald-400">{currency.buy}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-red-400">{currency.sell}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium space-x-2">
                        <button onClick={() => handleOpenModalForEdit(currency)} className="text-indigo-400 hover:text-indigo-300">Edit</button>
                        <button onClick={() => deleteCurrency(currency.id)} className="text-red-500 hover:text-red-400">Delete</button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        )}
        {isModalOpen && <Modal currency={editingCurrency} onSave={handleSave} onClose={handleCloseModal} />}
        </div>
        
        {/* Change Credentials Panel */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-2xl">
            <h2 className="text-2xl font-bold text-brand-gold mb-6">Change Credentials</h2>
            <form onSubmit={handleCredentialChange} className="space-y-4 max-w-sm">
                 <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-300">Username</label>
                    <input type="text" id="username" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} required className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                <div>
                    <label htmlFor="new-password"className="block text-sm font-medium text-gray-300">New Password</label>
                    <input type="password" id="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                 <div>
                    <label htmlFor="confirm-password"className="block text-sm font-medium text-gray-300">Confirm New Password</label>
                    <input type="password" id="confirm-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1 block w-full bg-slate-900 border border-slate-600 rounded-md p-2 text-white focus:ring-brand-gold focus:border-brand-gold" />
                </div>
                <div className="flex items-center gap-4">
                     <button type="submit" className="bg-brand-gold text-brand-blue font-bold py-2 px-4 rounded-md hover:bg-yellow-400 transition-colors duration-300">
                        Save Changes
                    </button>
                    {credentialMessage && <p className={`text-sm ${credentialMessage.includes('successfully') ? 'text-emerald-400' : 'text-red-400'}`}>{credentialMessage}</p>}
                </div>
            </form>
        </div>
    </div>
  );
};

export default AdminPanel;
