import React, { useMemo, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
  ActivityIndicator,
  FlatList,
  Modal,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRates } from '../../context/RatesContext'; // Veriyi Context'ten al







// 1. Piyasalar sayfası için HTML'den gelen YENİ renk paleti
const Colors = {
  light: {
    primary: '#386A20',
    background: '#FEFBFF',
    surface: '#FDF8FD',
    primaryText: '#1C1B1F',
    secondaryText: '#49454E',
    positive: '#4CAF50',
    positiveContainer: '#E8F5E9',
    negative: '#F44336',
    negativeContainer: '#FFEBEE',
    outline: '#d0e7d0', // index'ten alındı
    surfaceContainer: '#e7f3e7', // index'ten alındı
  },
  dark: {
    primary: '#386A20',
    background: '#1C1B1F',
    surface: '#2a292d',
    primaryText: '#E6E1E5',
    secondaryText: '#CAC4D0',
    positive: '#66BB6A',
    positiveContainer: '#1B3E1F',
    negative: '#EF5350',
    negativeContainer: '#501c1c',
    outline: '#4a5a4a', // index'ten alındı
    surfaceContainer: '#2d3d2d', // index'ten alındı
  },
};

// Para birimi formatlama yardımcısı (index.tsx'ten kopyalandı)
const formatCurrency = (
  value: number,
  currency: string,
  digits: number = 2
) => {
  return new Intl.NumberFormat('tr-TR', {
    // Formatlama lokali (tr-TR)
    style: 'currency',
    currency: currency, // Dinamik para birimi
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
};

// Her bir kur kartı için bileşen (GÜNCELLENDİ)
const KurKarti = ({
  currencyCode,
  currencyName,
  rateInBase,
  prevRateInBase, // YENİ: Önceki günün kuru
  baseCurrency,
  colors,
  styles,
}: {
  currencyCode: string;
  currencyName: string;
  rateInBase: number;
  prevRateInBase: number | null; // YENİ
  baseCurrency: string;
  colors: any;
  styles: any;
}) => {
  // Alış/Satış fiyatlarını simüle et (Aynı)
  const satisFiyati = rateInBase * 1.002;
  const alisFiyati = rateInBase * 0.998;

  // --- GÜNCELLEME: Gerçek % Değişimi Hesapla ---
  let percentChange: string | null = null;
  let isPositive = false;

  // Sadece önceki günün verisi varsa ve 0 değilse hesapla
  if (
    prevRateInBase &&
    prevRateInBase > 0 &&
    rateInBase > 0 &&
    rateInBase !== prevRateInBase
  ) {
    const change = ((rateInBase - prevRateInBase) / prevRateInBase) * 100;
    if (!isNaN(change)) {
      percentChange = change.toFixed(2);
      isPositive = change >= 0;
    }
  }
  // --- GÜNCELLEME SONU ---


  

  return (
    <View style={styles.card}>
      {/* Üst Kısım */}
      <View style={styles.cardTopRow}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>
            {currencyCode === 'TRY' ? 'TL' : currencyCode}{' '}
            <Text style={styles.cardSubtitle}>
              / {currencyCode === 'TRY' ? 'Türk Lirası' : currencyName}
            </Text>
          </Text>

          {/* Yüzde değişimi (sadece veri varsa göster) */}
          {percentChange !== null ? (
            <View
              style={[
                styles.changeChip,
                isPositive
                  ? styles.changeChipPositive
                  : styles.changeChipNegative,
              ]}
            >
              <Text
                style={[
                  styles.changeText,
                  isPositive
                    ? styles.changeTextPositive
                    : styles.changeTextNegative,
                ]}
              >
                {isPositive ? '+' : ''}
                {percentChange}%
              </Text>
            </View>
          ) : (
            // Veri yoksa boşluk bırak (tasarımın kaymaması için)
            <View style={[styles.changeChip, { backgroundColor: 'transparent' }]} />
          )}
        </View>

        {/* Sparkline İkon (sadece veri varsa göster) */}
        <View style={styles.sparkline}>
          {percentChange !== null ? (
            <MaterialIcons
              name={isPositive ? 'trending-up' : 'trending-down'}
              size={64}
              color={isPositive ? colors.positive : colors.negative}
            />
          ) : (
            // Veri yoksa nötr ikon göster
            <MaterialIcons
              name="trending-flat"
              size={64}
              color={colors.secondaryText}
            />
          )}
        </View>

        {/* Alarm Butonu */}

      </View>

      {/* Alt Kısım: Alış / Satış (Aynı) */}
      <View style={styles.cardBottomRow}>
        <View>
          <Text style={styles.priceLabel}>Foreign Exchange</Text>
          <Text style={styles.priceText}>
            {formatCurrency(alisFiyati, baseCurrency, 4)}
          </Text>
        </View>
        <View>
          <Text style={styles.priceLabel}>Foreign Exchange Sales</Text>
          <Text style={styles.priceText}>
            {formatCurrency(satisFiyati, baseCurrency, 4)}
          </Text>
        </View>
      </View>
    </View>
  );
};

// Para birimi seçme butonu (index.tsx'ten uyarlandı)
const CurrencyDisplayButton = ({
  currency,
  onPress,
  colors,
  styles,
}: {
  currency: string;
  onPress: () => void;
  colors: any;
  styles: any;
}) => (
  <TouchableOpacity style={styles.currencyButton} onPress={onPress}>
    <MaterialIcons
      name="public"
      size={16}
      color={colors.secondaryText}
      style={{ marginRight: 8 }}
    />
    <Text style={styles.currencyButtonText}>
      {currency === 'TRY' ? 'TL' : currency}
    </Text>
    <MaterialIcons
      name="arrow-drop-down"
      size={20}
      color={colors.secondaryText}
    />
  </TouchableOpacity>
);

export default function PiyasalarScreen() {
  // 2. Dinamik renk şeması ve stiller
  const colorScheme = useColorScheme() ?? 'light';
  const styles = useMemo(() => createStyles(colorScheme), [colorScheme]);
  const currentColors = Colors[colorScheme];



  // 3. Verileri Context'ten Çekme
  const {
    ratesData,
    prevRatesData, // YENİ: Önceki günün verisini Context'ten al
    currencyNames,
    currencyList,
    isLoading,
    lastUpdated,
  } = useRates();

  // 4. YENİ: Ekrana özel state'ler
  const [baseCurrency, setBaseCurrency] = useState('TRY');
  const [modalVisible, setModalVisible] = useState(false);

  // 5. YENİ: Modal fonksiyonları
  const onSelectCurrency = (currency: string) => {
    setBaseCurrency(currency);
    setModalVisible(false);
  };

  // 6. Render Fonksiyonu (Dinamik)
  const renderKurKarti = ({ item: currencyCode }: { item: string }) => {
    // GÜNCELLEME: prevRatesData kontrolü eklendi
    if (
      currencyCode === baseCurrency ||
      !ratesData ||
      !ratesData[baseCurrency] ||
      !prevRatesData || // Eğer önceki günün verisi henüz yüklenmediyse...
      !prevRatesData[baseCurrency]
    ) {
      return null;
    }

    // Bugünkü kur
    const rateInBase = ratesData[baseCurrency] / ratesData[currencyCode];
    // Dünkü kur
    const prevRateInBase = prevRatesData[currencyCode]
      ? prevRatesData[baseCurrency] / prevRatesData[currencyCode]
      : null; // Eğer kur dün yoksa (yeni eklenmişse) null

    const currencyName = currencyNames[currencyCode] || currencyCode;

    return (
      <KurKarti
        currencyCode={currencyCode}
        currencyName={currencyName}
        rateInBase={rateInBase}
        prevRateInBase={prevRateInBase} // YENİ: Prop olarak gönder
        baseCurrency={baseCurrency}
        colors={currentColors}
        styles={styles}
      />
    );
  };





  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 1. Top App Bar */}
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>Foreign Exchange Market</Text>

      </View>

      {/* 2. Son Güncelleme ve YENİ Temel Para Birimi Seçici */}
      <View style={styles.timestampContainer}>
        <Text style={styles.timestampText}>
          {isLoading ? 'Yükleniyor...' : `Last Updated: ${lastUpdated}`}
        </Text>
        {/* YENİ BUTON */}
        <CurrencyDisplayButton
          currency={baseCurrency}
          onPress={() => setModalVisible(true)}
          colors={currentColors}
          styles={styles}
        />
        
      </View>

      {/* piyasa-2 */}


      {/* 3. Kur Listesi */}
      
      {isLoading ? (
        <ActivityIndicator
          size="large"
          color={currentColors.primary}
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={currencyList}
          renderItem={renderKurKarti}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.listContentContainer}
          // 'baseCurrency' değiştiğinde listeyi yeniden render et
          extraData={baseCurrency}
        />
      )}
      



      {/* YENİ: Para Birimi Seçme Modalı */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView
          style={[styles.safeArea, { backgroundColor: currentColors.background }]}
        >
          <View style={styles.modalHeader}>
            <Text
              style={[styles.modalTitle, { color: currentColors.primaryText }]}
            >
              Select Base Currency
            </Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <MaterialIcons
                name="close"
                size={28}
                color={currentColors.primaryText}
              />
            </TouchableOpacity>
          </View>

          /*
          <FlatList
            data={currencyList} // Context'ten gelen tam liste
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => onSelectCurrency(item)}
              >
                <Text
                  style={[
                    styles.modalItemText,
                    { color: currentColors.primaryText },
                  ]}
                >
                  {item === 'TRY' ? 'TL' : item}{' '}
                  <Text style={{ color: currentColors.secondaryText }}>
                    - {currencyNames[item] || ''}
                  </Text>
                </Text>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

// 5. Stiller (Piyasalar sayfasına özel)
const createStyles = (scheme: 'light' | 'dark') => {
  const colors = Colors[scheme];
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    appBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 64,
      paddingHorizontal: 16,
      marginTop: Platform.OS === 'android' ? 16 : 0,
    },
    appBarTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: colors.primary,
    },
    searchButton: {
      width: 48,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
    },
    // Güncelleme Konteyneri (Yatayda hizalandı)
    timestampContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingBottom: 8,
    },
    timestampText: {
      fontSize: 14,
      color: colors.secondaryText,
    },
    // YENİ: Para Birimi Seçme Butonu Stili
    currencyButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 4,
      paddingHorizontal: 10,
      borderRadius: 999,
      backgroundColor: colors.surfaceContainer,
    },
    currencyButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.secondaryText,
    },
    // ... (Liste ve Kart stilleri aynı)
    listContentContainer: {
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 32,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 6,
      elevation: 3,
      marginBottom: 12,
    },
    cardTopRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center', // Dikeyde ortala
    },
    cardTitleContainer: {
      flex: 1,
      marginRight: 8,
    },
    cardTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.primaryText,
    },
    cardSubtitle: {
      fontWeight: '500',
      color: colors.secondaryText,
    },
    changeChip: {
      height: 32,
      borderRadius: 999,
      paddingHorizontal: 12,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 8,
      alignSelf: 'flex-start',
      minWidth: 70, // Yüzde -0.05% gibi sığması için min genişlik
    },
    changeChipPositive: {
      backgroundColor: colors.positiveContainer,
    },
    changeChipNegative: {
      backgroundColor: colors.negativeContainer,
    },
    changeText: {
      fontSize: 14,
      fontWeight: '500',
    },
    changeTextPositive: {
      color: colors.positive,
    },
    changeTextNegative: {
      color: colors.negative,
    },
    sparkline: {
      width: 64,
      height: 64,
      marginHorizontal: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    alarmButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardBottomRow: {
      flexDirection: 'row',
      gap: 24,
      paddingTop: 12,
    },
    priceLabel: {
      fontSize: 12,
      color: colors.secondaryText,
    },
    priceText: {
      fontSize: 18,
      fontWeight: '500',
      color: colors.primaryText,
    },
    // YENİ: Modal Stilleri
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
    },
    modalItem: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.surfaceContainer,
    },
    modalItemText: {
      fontSize: 18,
    },
    // --- YENİ EKLENECEK STİL ---
    adContainer: {
      marginBottom: 12, // Kur kartlarıyla aynı alt boşluğu ver
    },
  });
};