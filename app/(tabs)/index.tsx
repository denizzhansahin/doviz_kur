import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
  ActivityIndicator,
  Modal, // Modal eklendi
  FlatList, // Liste için eklendi
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useState, useMemo, useEffect } from 'react';
import * as Clipboard from 'expo-clipboard';





// -----------------------------------------------------------------

// 1. HTML'den gelen renk paletini tanımlayalım
const Colors = {
  light: {
    primary: '#4CAF50',
    background: '#f6f8f6',
    surface: '#f8fcf8',
    onSurface: '#0e1b0e',
    onSurfaceVariant: '#4e974e',
    outline: '#d0e7d0',
    surfaceContainer: '#e7f3e7',
    text: '#0e1b0e',
    textSecondary: '#4e974e',
  },
  dark: {
    primary: '#4CAF50',
    background: '#112111',
    surface: '#1A2C1A',
    onSurface: '#e0e4e0',
    onSurfaceVariant: '#b8d0b8',
    outline: '#4a5a4a',
    surfaceContainer: '#2d3d2d',
    text: '#e0e4e0',
    textSecondary: '#b8d0b8',
  },
};

// API URL'i düzeltildi (v1 eklendi)
const API_URL = 'https://api.frankfurter.dev/v1';

export default function HomeScreen() {
  // 2. Dinamik renk şeması ve stiller
  const colorScheme = useColorScheme() ?? 'light';
  const styles = useMemo(() => createStyles(colorScheme), [colorScheme]);
  const currentColors = Colors[colorScheme];


  // 3. Ekran state'leri
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('TRY');
  const [convertedAmount, setConvertedAmount] = useState('0');

  // Tüm kur verilerini (oranları) saklamak için
  const [ratesData, setRatesData] = useState<{ [key: string]: number } | null>(
    null
  );
  // Tüm para birimi listesini (örn: ['AUD', 'BGN'...]) saklamak için
  const [currencyList, setCurrencyList] = useState<string[]>([]);

  // 'isLoading' sadece ilk veri çekme işlemi için
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('N/A');

  // Modal (Açılır Liste) yönetimi için state'ler
  const [modalVisible, setModalVisible] = useState(false);
  // Modal'ın 'from' (kaynak) mı 'to' (hedef) için mi açıldığını belirler
  const [isSelectingFor, setIsSelectingFor] = useState<'from' | 'to'>('from');

  // 4. API'den Veri Çekme (SADECE 1 KEZ ÇALIŞIR)
  useEffect(() => {
    async function fetchAllRates() {
      setIsLoading(true);
      setLastUpdated('Yükleniyor...');
      try {
        // Düzeltilmiş URL ile tüm verileri çekiyoruz
        const response = await fetch(`${API_URL}/latest`);
        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();

        // API'nin base'i EUR olduğu için EUR: 1'i manuel ekle
        data.rates.EUR = 1.0;

        setRatesData(data.rates); // Tüm kur oranlarını state'e kaydet

        // Para birimi listesini (AUD, BGN...) oluştur ve sırala
        const allCurrencies = Object.keys(data.rates).sort();
        setCurrencyList(allCurrencies);

        // Son güncelleme tarihini ayarla
        setLastUpdated(
          new Date(data.date).toLocaleString('tr-TR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
          })
        );
      } catch (error) {
        console.error('Error fetching rates data:', error);
        setLastUpdated('Hata');
        setRatesData(null);
      } finally {
        setIsLoading(false); // Yükleme bitti
      }
    }

    fetchAllRates();
  }, []); // Bağımlılık dizisi boş = Sadece uygulama açıldığında 1 kez çalışır

  // 5. HESAPLAMA (STATE DEĞİŞTİĞİNDE ÇALIŞIR)
  useEffect(() => {
    if (!ratesData) {
      setConvertedAmount('0');
      return;
    }
    const numAmount = parseFloat(amount.replace(',', '.')) || 0;
    if (numAmount === 0) {
      setConvertedAmount(formatCurrency(0, toCurrency));
      return;
    }
    if (fromCurrency === toCurrency) {
      setConvertedAmount(formatCurrency(numAmount, toCurrency));
      return;
    }
    const rateFrom = ratesData[fromCurrency];
    const rateTo = ratesData[toCurrency];
    if (rateFrom && rateTo) {
      const amountInEUR = numAmount / rateFrom;
      const result = amountInEUR * rateTo;
      setConvertedAmount(formatCurrency(result, toCurrency));
    } else {
      setConvertedAmount('Error');
    }
  }, [amount, fromCurrency, toCurrency, ratesData]);

  // 6. Fonksiyonlar
  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const handleCopy = () => {
    if (convertedAmount !== 'Error' && convertedAmount !== '-') {
      Clipboard.setStringAsync(convertedAmount);
    }
  };

  // Para birimi formatlama yardımcısı
  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  // Modal'ı açan fonksiyon
  const openModal = (selectionType: 'from' | 'to') => {
    setIsSelectingFor(selectionType);
    setModalVisible(true);
  };

  // Modal'dan birim seçildiğinde
  const onSelectCurrency = (currency: string) => {
    if (isSelectingFor === 'from') {
      setFromCurrency(currency);
    } else {
      setToCurrency(currency);
    }
    setModalVisible(false);
  };

  // Para birimi seçme butonu (Eski SegmentedControl yerine)
  const CurrencyDisplayButton = ({
    currency,
    onPress,
  }: {
    currency: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.currencyButton} onPress={onPress}>
      <Text style={styles.currencyButtonText}>
        {currency === 'TRY' ? 'TL' : currency}
      </Text>
      <MaterialIcons
        name="arrow-drop-down"
        size={24}
        color={currentColors.onSurface}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. Top App Bar */}
        <View style={styles.appBar}>
          <TouchableOpacity style={styles.appBarIcon}>
          </TouchableOpacity>
          <Text style={styles.appBarTitle}>Pro - Currency Converter</Text>
          <View style={styles.appBarIcon} />
        </View>
        
        {/*ana-sayfa */}

        {/* 2. Ana Kart */}
        <View style={styles.mainCard}>
          {/* Tutar Girişi */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Amount</Text>
            <TextInput
              style={styles.textInput}
              placeholder="100"
              placeholderTextColor={currentColors.onSurfaceVariant}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />
          </View>

          {/* Para Birimi Seçicileri (YENİ TASARIM) */}
          <View style={styles.selectorsContainer}>
            {/* From */}
            <View style={styles.selector}>
              <Text style={styles.label}>From</Text>
              <CurrencyDisplayButton
                currency={fromCurrency}
                onPress={() => openModal('from')}
              />
            </View>

            {/* Swap Butonu */}
            <TouchableOpacity style={styles.swapButton} onPress={handleSwap}>
              <MaterialIcons
                name="swap-horiz"
                size={28}
                color={currentColors.primary}
              />
            </TouchableOpacity>

            {/* To */}
            <View style={styles.selector}>
              <Text style={styles.label}>To</Text>
              <CurrencyDisplayButton
                currency={toCurrency}
                onPress={() => openModal('to')}
              />
            </View>
          </View>

          {/* Sonuç Alanı */}
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>
              {amount || 0} {fromCurrency === 'TRY' ? 'TL' : fromCurrency} equals
            </Text>
            <View style={styles.resultRow}>
              {isLoading ? (
                <ActivityIndicator
                  size="large"
                  color={currentColors.primary}
                  style={{ height: 58 }}
                />
              ) : (
                <Text style={styles.resultText}>{convertedAmount}</Text>
              )}
              <TouchableOpacity onPress={handleCopy} style={styles.copyButton}>
                <MaterialIcons
                  name="content-copy"
                  size={22}
                  color={currentColors.onSurfaceVariant}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Son Güncelleme */}
          <Text style={styles.footerText}>Last updated: {lastUpdated}</Text>
        </View>
        {/* 2. Kısım: Yerel Reklam Alanı */}

        {/* ana-sayfa-native */}

      </ScrollView>

      {/* Para Birimi Seçme Modalı */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={styles.modalSafeArea}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              Select Currency ({isSelectingFor === 'from' ? 'From' : 'To'})
            </Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <MaterialIcons
                name="close"
                size={28}
                color={currentColors.onSurface}
              />
            </TouchableOpacity>
          </View>
          <FlatList
            data={currencyList}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => onSelectCurrency(item)}
              >
                <Text style={styles.modalItemText}>
                  {item === 'TRY' ? 'TL' : item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

// 6. Dinamik StyleSheet Fonksiyonu
const createStyles = (scheme: 'light' | 'dark') => {
  const colors = Colors[scheme];
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      flex: 1,
      paddingHorizontal: 16,
    },
    // ... (appBar, mainCard, inputGroup, textInput stilleri aynı)
    appBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 56,
      marginTop: Platform.OS === 'android' ? 16 : 0,
    },
    appBarIcon: {
      width: 48,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
    },
    appBarTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.onSurface,
    },
    mainCard: {
      backgroundColor: colors.surface,
      borderRadius: 24,
      padding: 24,
      marginTop: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 12,
      elevation: 5,
    },
    inputGroup: {
      width: '100%',
    },
    label: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.onSurfaceVariant,
      marginBottom: 8,
      paddingHorizontal: 4,
    },
    textInput: {
      height: 56,
      borderWidth: 1,
      borderColor: colors.outline,
      borderRadius: 16,
      paddingHorizontal: 16,
      fontSize: 18,
      color: colors.onSurface,
      backgroundColor: colors.surface,
    },
    // Seçiciler
    selectorsContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      width: '100%',
      paddingVertical: 24,
    },
    selector: {
      flex: 1,
    },
    swapButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 8,
      marginBottom: 6,
    },

    // YENİ: Para Birimi Seçme Butonu (Eski SegmentedControl yerine)
    currencyButton: {
      flexDirection: 'row',
      height: 48,
      backgroundColor: colors.surfaceContainer,
      borderRadius: 9999, // rounded-full
      paddingHorizontal: 16,
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    currencyButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.onSurface,
    },

    // ... (resultContainer, resultRow, resultText, copyButton, footerText stilleri aynı)
    resultContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 16,
    },
    resultLabel: {
      fontSize: 16,
      color: colors.onSurfaceVariant,
      marginBottom: 8,
    },
    resultRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 58,
    },
    resultText: {
      fontSize: 48,
      fontWeight: 'bold',
      color: colors.onSurface,
      letterSpacing: -1,
      lineHeight: 58,
    },
    copyButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 12,
    },
    footerText: {
      fontSize: 12,
      color: colors.onSurfaceVariant,
      textAlign: 'center',
      paddingTop: 8,
      minHeight: 18,
    },

    // YENİ: Modal Stilleri
    modalSafeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.outline,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.onSurface,
    },
    modalItem: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.surfaceContainer,
    },
    modalItemText: {
      fontSize: 18,
      color: colors.onSurface,
    },
    adContainer: {
      width: '100%',
    },
    adWrapper: {
      paddingHorizontal: 16, // Reklam kartına kenar boşluğu
    },
    bannerAdContainer: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
    },
  });
};