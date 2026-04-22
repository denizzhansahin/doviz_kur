import React, { createContext, useContext } from 'react';

// Paylaşacağımız verilerin türlerini tanımlıyoruz
export interface RatesContextType {
  ratesData: { [key: string]: number } | null;
  prevRatesData: { [key: string]: number } | null; // Önceki günün verisi
  currencyNames: { [key: string]: string };
  currencyList: string[];
  isLoading: boolean;
  lastUpdated: string;
}

// Context'i oluşturuyoruz
export const RatesContext = createContext<RatesContextType | undefined>(
  undefined
);

// Veriyi tüketmek için kısa bir yol (custom hook)
export function useRates() {
  const context = useContext(RatesContext);
  if (!context) {
    throw new Error('useRates, RatesProvider içinde kullanılmalıdır');
  }
  return context;
}