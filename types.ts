
export interface Currency {
  id: string;
  code: string;
  name: string;
  buy: number;
  sell: number;
}

export type Page = 'home' | 'gallery' | 'about' | 'contact' | 'admin';

export interface CurrencyDataHook {
    currencies: Currency[];
    loading: boolean;
    addCurrency: (currency: Omit<Currency, 'id'>) => void;
    updateCurrency: (currency: Currency) => void;
    deleteCurrency: (id: string) => void;
}

export interface AuthHook {
    isAuthenticated: boolean;
    login: (user: string, pass: string) => boolean;
    logout: () => void;
    updateCredentials: (user: string, pass: string) => void;
    getCurrentUser: () => string;
}
