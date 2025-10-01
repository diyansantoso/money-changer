
import React from 'react';
import type { Currency } from '../types';

interface CurrencyTableProps {
  currencies: Currency[];
  loading: boolean;
}

const CurrencyTable: React.FC<CurrencyTableProps> = ({ currencies, loading }) => {
  if (loading) {
    return <div className="text-center p-8">Loading rates...</div>;
  }
  
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 bg-brand-blue">
        <h3 className="text-xl font-bold text-white">Tabel Kurs Mata Uang Asing</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Mata Uang</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Beli</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Jual</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {currencies.map((currency) => (
              <tr key={currency.id} className="hover:bg-slate-700/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="text-sm font-medium text-white">{currency.code}</div>
                    <div className="text-sm text-gray-400 ml-3">{currency.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-emerald-400 font-semibold">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(currency.buy)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-red-400 font-semibold">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(currency.sell)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CurrencyTable;
