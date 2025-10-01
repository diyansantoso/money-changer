
import { useState, useEffect } from 'react';
import type { Currency, CurrencyDataHook } from '../types';

const INITIAL_CURRENCIES: Currency[] = [
  { id: '1', code: 'USD', name: 'US Dollar', buy: 15100, sell: 15300 },
  { id: '2', code: 'EUR', name: 'Euro', buy: 16200, sell: 16450 },
  { id: '3', code: 'SGD', name: 'Singapore Dollar', buy: 11150, sell: 11350 },
  { id: '4', code: 'AUD', name: 'Australian Dollar', buy: 9900, sell: 10100 },
  { id: '5', code: 'JPY', name: 'Japanese Yen', buy: 128.5, sell: 130.5 },
  { id: '6', code: 'GBP', name: 'British Pound', buy: 19000, sell: 19300 },
];

const STORAGE_KEY = 'gtg-money-changer-currencies';

export const useCurrencyData = (): CurrencyDataHook => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);
      if (storedData) {
        setCurrencies(JSON.parse(storedData));
      } else {
        setCurrencies(INITIAL_CURRENCIES);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CURRENCIES));
      }
    } catch (error) {
      console.error("Failed to load currency data from localStorage", error);
      setCurrencies(INITIAL_CURRENCIES);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(currencies));
        } catch (error) {
            console.error("Failed to save currency data to localStorage", error);
        }
    }
  }, [currencies, loading]);

  const addCurrency = (currency: Omit<Currency, 'id'>) => {
    const newCurrency = { ...currency, id: new Date().toISOString() };
    setCurrencies(prev => [...prev, newCurrency]);
  };

  const updateCurrency = (updatedCurrency: Currency) => {
    setCurrencies(prev => prev.map(c => (c.id === updatedCurrency.id ? updatedCurrency : c)));
  };

  const deleteCurrency = (id: string) => {
    setCurrencies(prev => prev.filter(c => c.id !== id));
  };

  return { currencies, loading, addCurrency, updateCurrency, deleteCurrency };
};
