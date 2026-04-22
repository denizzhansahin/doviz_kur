import React, { useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import {
  RatesContext,
  RatesContextType,
} from '../../context/RatesContext';

// Renkleri tanımlayalım (genel bir varsayım)
const TabColors = {
  light: {
    tint: '#386A20',
    inactive: '#49454E',
    background: '#FEFBFF',
  },
  dark: {
    tint: '#66BB6A',
    inactive: '#CAC4D0',
    background: '#1C1B1F',
  },
};

const API_URL = 'https://api.frankfurter.dev/v1';

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';

  // State'ler
  const [ratesData, setRatesData] = useState<{ [key: string]: number } | null>(
    null
  );
  // YENİ: Önceki günün verisi için state
  const [prevRatesData, setPrevRatesData] = useState<
    { [key: string]: number } | null
  >(null);
  const [currencyNames, setCurrencyNames] =useState<{ [key: string]: string }>(
    {}
  );
  const [currencyList, setCurrencyList] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('...');

  // API'den Veri Çekme (GÜNCELLENDİ)
  useEffect(() => {
    async function fetchAllData() {
      setIsLoading(true);
      setLastUpdated('Yükleniyor...');
      try {
        // 1. GÜNCEL Kurları Çek
        const ratesResponse = await fetch(`${API_URL}/latest`);
        if (!ratesResponse.ok)
          throw new Error('Rates network response was not ok');
        const latestData = await ratesResponse.json();

        // 2. KUR İSİMLERİNİ Çek
        const namesResponse = await fetch(`${API_URL}/currencies`);
        if (!namesResponse.ok)
          throw new Error('Currencies network response was not ok');
        const namesData = await namesResponse.json();
        namesData.TRY = 'Türk Lirası';
        setCurrencyNames(namesData);

        // 3. YENİ: ÖNCEKİ GÜNÜN Kurlarını Çek
        const latestDate = new Date(latestData.date);
        let prevRates = null;
        let daysToSubtract = 1;

        // Hafta sonu/tatil günlerini atlamak için 5 gün geriye kadar dene
        while (prevRates === null && daysToSubtract <= 5) {
          const dateToTry = new Date(latestDate);
          dateToTry.setDate(latestDate.getDate() - daysToSubtract);
          const dateToTryStr = dateToTry.toISOString().split('T')[0];

          const prevRatesResponse = await fetch(`${API_URL}/${dateToTryStr}`);
          if (prevRatesResponse.ok) {
            const prevData = await prevRatesResponse.json();
            prevRates = prevData.rates;
            prevRates.EUR = 1.0; // EUR'u manuel ekle
          }
          daysToSubtract++;
        }
        setPrevRatesData(prevRates); // Önceki günün verisini state'e ata

        // 4. GÜNCEL veriyi state'e ata
        latestData.rates.EUR = 1.0;
        setRatesData(latestData.rates);

        const allCurrencies = Object.keys(latestData.rates).sort();
        setCurrencyList(allCurrencies);

        setLastUpdated(
          new Date(latestData.date).toLocaleString('tr-TR', {
            day: '2-digit',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit',
          })
        );
      } catch (error) {
        console.error('API verisi çekilirken hata oluştu:', error);
        setLastUpdated('Hata oluştu');
      } finally {
        setIsLoading(false);
      }
    }

    fetchAllData();
  }, []);

  // Paylaşılacak veriyi paketle (GÜNCELLENDİ)
  const contextValue: RatesContextType = {
    ratesData,
    prevRatesData, // Önceki günün verisini Context'e ekle
    currencyNames,
    currencyList,
    isLoading,
    lastUpdated,
  };

  return (
    <RatesContext.Provider value={contextValue}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: TabColors[colorScheme].tint,
          tabBarInactiveTintColor: TabColors[colorScheme].inactive,
          tabBarStyle: {
            backgroundColor: TabColors[colorScheme].background,
          },
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Converter',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="swap-horiz" size={28} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="piyasalar"
          options={{
            title: 'Markets',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="show-chart" size={28} color={color} />
            ),
          }}
        />

                <Tabs.Screen
          name="hakkinda"
          options={{
            title: 'Info',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="info" size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </RatesContext.Provider>
  );
}