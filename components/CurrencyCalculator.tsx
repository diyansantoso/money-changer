
import React, { useState, useMemo } from 'react';
import type { Currency } from '../types';

interface CurrencyCalculatorProps {
  currencies: Currency[];
}

const CurrencyCalculator: React.FC<CurrencyCalculatorProps> = ({ currencies }) => {
  const [amount, setAmount] = useState<number | string>(100);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('IDR');

  const currencyOptions = useMemo(() => [
    { code: 'IDR', name: 'Indonesian Rupiah' },
    ...currencies.map(c => ({ code: c.code, name: c.name }))
  ], [currencies]);

  const convertedAmount = useMemo(() => {
    if (amount === '' || !currencies.length) return '';

    const numAmount = Number(amount);
    if (isNaN(numAmount)) return '';

    if (fromCurrency === toCurrency) return numAmount.toFixed(2);

    const fromRate = currencies.find(c => c.code === fromCurrency);
    const toRate = currencies.find(c => c.code === toCurrency);

    // From Foreign to IDR
    if (fromCurrency !== 'IDR' && toCurrency === 'IDR') {
      return (numAmount * (fromRate?.buy ?? 0)).toFixed(2);
    }
    // From IDR to Foreign
    if (fromCurrency === 'IDR' && toCurrency !== 'IDR') {
      return (numAmount / (toRate?.sell ?? 1)).toFixed(2);
    }
    // From Foreign to Foreign
    if (fromRate && toRate) {
      const amountInIDR = numAmount * fromRate.buy;
      return (amountInIDR / toRate.sell).toFixed(2);
    }

    return '';
  }, [amount, fromCurrency, toCurrency, currencies]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^[0-9]*\.?[0-9]*$/.test(value)) {
      setAmount(value);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };
  
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-bold text-white mb-4">Kalkulator Kurs</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="from" className="block text-sm font-medium text-gray-300">Anda Punya</label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="text"
              name="amount"
              id="amount"
              value={amount}
              onChange={handleAmountChange}
              className="flex-1 block w-full rounded-none rounded-l-md bg-slate-900 border-slate-600 focus:ring-brand-gold focus:border-brand-gold sm:text-sm p-2"
              placeholder="100"
            />
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-slate-600 bg-slate-700 text-gray-300 text-sm focus:ring-brand-gold focus:border-brand-gold"
            >
              {currencyOptions.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
        
        <div className="flex justify-center">
            <button onClick={swapCurrencies} className="p-2 rounded-full bg-slate-700 hover:bg-brand-gold text-white hover:text-brand-blue transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 12l-4-4m4 4l4-4m6 8v-12m0 12l-4-4m4 4l4-4" />
                </svg>
            </button>
        </div>

        <div>
          <label htmlFor="to" className="block text-sm font-medium text-gray-300">Anda Dapatkan</label>
          <div className="mt-1 flex rounded-md shadow-sm">
            <input
              type="text"
              name="converted"
              id="converted"
              value={convertedAmount}
              readOnly
              className="flex-1 block w-full rounded-none rounded-l-md bg-slate-900 border-slate-600 sm:text-sm p-2 text-emerald-400 font-bold"
            />
             <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-slate-600 bg-slate-700 text-gray-300 text-sm focus:ring-brand-gold focus:border-brand-gold"
            >
              {currencyOptions.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyCalculator;
