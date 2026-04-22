import React, { useMemo } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
  Image, // Image bileşenini import ettik
  Linking,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import Logo from "../../assets/images/icon1.png"




// 1. Hakkında sayfası için HTML'den gelen YENİ renk paleti
const Colors = {
  light: {
    primary: '#19e619',
    background: '#f6f8f6',
    primaryContainer: 'rgba(25, 230, 25, 0.2)', // primary/20
    contactItemBackground: 'rgba(228, 228, 231, 0.5)', // zinc-100/50
    text: '#18181b', // zinc-900
    textSecondary: '#71717a', // zinc-600
    outline: 'rgba(0, 0, 0, 0.1)', // black/10
    // HTML'deki özel stiller
    primaryDarker: '#0d850d',
    primaryLighter: '#6aff6a',
  },
  dark: {
    primary: '#19e619',
    background: '#112111',
    primaryContainer: 'rgba(25, 230, 25, 0.3)', // primary/30
    contactItemBackground: 'rgba(39, 39, 42, 0.5)', // zinc-800/50
    text: '#f4f4f5', // zinc-100
    textSecondary: '#a1a1aa', // zinc-400
    outline: 'rgba(255, 255, 255, 0.1)', // white/10
    // HTML'deki özel stiller
    primaryDarker: '#0d850d',
    primaryLighter: '#6aff6a',
  },
};

// Logo URL'si (HTML'den alındı
export default function HakkindaScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const styles = useMemo(() => createStyles(colorScheme), [colorScheme]);
  const currentColors = Colors[colorScheme];
  const router = useRouter();


  const handleLink = (url: string) => {
    Linking.openURL(url).catch((err) =>
      console.error('Link açılırken hata oluştu:', err)
    );
  };

  const ContactItem = ({
    icon,
    title,
    subtitle,
    url,
  }: {
    icon: keyof typeof MaterialIcons.glyphMap;
    title: string;
    subtitle: string;
    url: string;
  }) => (
    <TouchableOpacity
      style={styles.contactItem}
      onPress={() => handleLink(url)}
    >
      <View style={styles.contactIconWrapper}>
        <MaterialIcons
          name={icon}
          size={24}
          style={styles.contactIcon}
          color={
            colorScheme === 'light'
              ? currentColors.primaryDarker
              : currentColors.primaryLighter
          }
        />
      </View>
      <View style={styles.contactTextContainer}>
        <Text style={styles.contactTitle}>{title}</Text>
        <Text style={styles.contactSubtitle}>{subtitle}</Text>
      </View>
      <MaterialIcons
        name="arrow-forward-ios"
        size={18}
        color={currentColors.textSecondary}
        style={styles.contactArrow}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 1. Top App Bar */}
      <View style={styles.appBar}>
        <TouchableOpacity
          style={styles.appBarIcon}
          onPress={() => router.back()}
        >
          <MaterialIcons
            name="arrow-back"
            size={24}
            color={currentColors.text}
          />
        </TouchableOpacity>
        <Text style={styles.appBarTitle}>About</Text>
        <View style={styles.appBarIcon} />
      </View>

      {/* hakkinda-1 */}


      {/* 2. Ana İçerik */}
      <ScrollView>
        <View style={styles.contentContainer}>
          {/* Logo Alanı (GÜNCELLENDİ) */}
          <View style={styles.logoContainer}>
            <Image
              source={Logo} // Logo buraya eklendi
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.titleText}>ProKurCebinde</Text>
            <Text style={styles.versionText}>Version 1.0.2</Text>
          </View>

          {/* hakkinda-2 */}


          {/* Yasal Alanı */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Legal</Text>
            <TouchableOpacity
              style={styles.linkButtonPrimary}
              onPress={() => router.navigate('/gizlilik')} // Gizlilik politikası URL'niz
            >
              <Text style={styles.linkButtonPrimaryText}>
                Terms of Use & Privacy Policy
              </Text>
            </TouchableOpacity>
          </View>

          {/* İletişim Alanı */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Communication</Text>
            <View style={{ gap: 8 }}>
              <ContactItem
                icon="language"
                title="Website"
                subtitle="www.denizhansahin.com"
                url="https://www.denizhansahin.com"
              />
              <ContactItem
                icon="mail-outline"
                title="E-Mail"
                subtitle="info@denizhansahin.com"
                url="mailto:info@denizhansahin.com"
              />
            </View>
          </View>
        </View>
        {/* 2. Kısım: Yerel Reklam Alanı */}


      </ScrollView>
    </SafeAreaView>
  );
}

// 3. Stiller (GÜNCELLENDİ)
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
      paddingHorizontal: 8,
      borderBottomWidth: 1,
      borderBottomColor: colors.outline,
      marginTop: Platform.OS === 'android' ? 16 : 0,
    },
    appBarIcon: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },
    appBarTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.text,
    },
    contentContainer: {
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingTop: 32,
      paddingBottom: 48,
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: 16,
      width: '100%',
      maxWidth: 360,
    },
    // Logo Stili (YENİ)
    logo: {
      width: 96, // HTML'deki h-24 w-24 karşılığı (1 unit = 4px)
      height: 96,
      marginBottom: 16, // HTML'deki mb-4 karşılığı
    },
    titleText: {
      fontSize: 28,
      fontWeight: 'bold',
      color: colors.text,
      textAlign: 'center',
    },
    versionText: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 4,
    },
    section: {
      width: '100%',
      maxWidth: 360,
      marginTop: 1,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.text,
      paddingHorizontal: 16,
      marginBottom: 12,
    },
    linkButtonPrimary: {
      backgroundColor: colors.primaryContainer,
      height: 48,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
    },
    linkButtonPrimaryText: {
      color: scheme === 'light' ? colors.primaryDarker : colors.primaryLighter,
      fontWeight: '500',
      fontSize: 16,
    },
    contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      backgroundColor: colors.contactItemBackground,
      borderRadius: 16,
    },
    contactIconWrapper: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primaryContainer,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
    },
    contactIcon: {},
    contactTextContainer: {
      flex: 1,
    },
    contactTitle: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.text,
    },
    contactSubtitle: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    contactArrow: {},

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