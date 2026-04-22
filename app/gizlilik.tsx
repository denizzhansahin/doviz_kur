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
  Linking, // Linkleri açmak için
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // Geri gitmek için

// 1. Hakkında sayfasıyla aynı renk paletini kullanalım (Tutarlılık için)
const Colors = {
  light: {
    primary: '#19e619',
    background: '#f6f8f6',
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
    contactItemBackground: 'rgba(39, 39, 42, 0.5)', // zinc-800/50
    text: '#f4f4f5', // zinc-100
    textSecondary: '#a1a1aa', // zinc-400
    outline: 'rgba(255, 255, 255, 0.1)', // white/10
    // HTML'deki özel stiller
    primaryDarker: '#0d850d',
    primaryLighter: '#6aff6a',
  },
};

export default function GizlilikPolitikasiScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const styles = useMemo(() => createStyles(colorScheme), [colorScheme]);
  const currentColors = Colors[colorScheme];
  const router = useRouter(); // Expo Router

  // Harici linkleri açmak için yardımcı fonksiyon
  const handleLink = (url: string) => {
    // URL'nin http/https içermediğini kontrol et
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url; // Varsayılan olarak https ekle
    }
    Linking.openURL(url).catch((err) =>
      console.error('Link açılırken hata oluştu:', err)
    );
  };

  const linkStyle = {
    color:
      colorScheme === 'light'
        ? currentColors.primaryDarker
        : currentColors.primaryLighter,
    textDecorationLine: 'underline',
  } as const;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 1. Top App Bar (BAŞLIK GÜNCELLENDİ) */}
      <View style={styles.appBar}>
        <TouchableOpacity
          style={styles.appBarIcon}
          onPress={() => router.back()} // Geri git
        >
          <MaterialIcons
            name="arrow-back"
            size={24}
            color={currentColors.text}
          />
        </TouchableOpacity>
        <Text style={styles.appBarTitle}>Kullanım & Gizlilik</Text>
        <View style={styles.appBarIcon} />
      </View>

      {/* 2. Ana İçerik (TAMAMEN GÜNCELLENDİ) */}
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={styles.lastUpdatedText}>
          Son Güncelleme / Last Updated: 6 Kasım 2025
        </Text>

        {/* --- KULLANIM ŞARTLARI TR --- */}
        <Text style={styles.mainTitle}>
          Kullanım Şartları ve Sorumluluk Reddi (TR)
        </Text>
        <Text style={styles.paragraph}>
          Bu mobil uygulamayı ("Hizmet") kullanarak aşağıdaki şartları kabul
          etmiş sayılırsınız:
        </Text>

        <Text style={styles.sectionTitle}>1. Finansal Sorumluluk Reddi</Text>
        <Text style={styles.paragraph}>
          Bilgilendirme Amacı: Hizmet içerisinde sunulan tüm finansal veriler,
          döviz kurları, grafikler ve diğer bilgiler yalnızca genel
          bilgilendirme amaçlıdır. Bu içerikler, finansal tavsiye, yatırım
          danışmanlığı, yasal tavsiye veya herhangi bir alım-satım teklifi
          olarak yorumlanmamalıdır.
        </Text>
        <Text style={styles.paragraph}>
          İşlem Sorumluluğu: Kullanıcılar, bu uygulamadaki verilere dayanarak
          alacakları finansal kararlardan veya yapacakları yatırımlardan
          tamamen kendileri sorumludur. Verilere dayalı olarak yapılan
          işlemlerden veya alınan kararlardan doğabilecek herhangi bir kayıp,
          zarar veya olumsuz sonuçtan "KurCebinde" veya geliştiricileri
          sorumlu tutulamaz.
        </Text>
        <Text style={styles.paragraph}>
          Finansal Amaçla Kullanım: Hizmet içerisindeki hiçbir veri, aktif
          ticaret, yatırım veya profesyonel finansal karar alma amacıyla
          kullanılmamalıdır.
        </Text>

        <Text style={styles.sectionTitle}>2. Veri Doğruluğu ve Güncelliği</Text>
        <Text style={styles.paragraph}>
          Hizmet içerisindeki veriler, üçüncü taraf kaynaklardan alınmakta
          olup, periyodik olarak güncellenmektedir. Ancak, verilerin
          doğruluğu, eksiksizliği, güvenilirliği veya güncelliği konusunda
          hiçbir garanti verilmemektedir.
        </Text>
        <Text style={styles.paragraph}>
          Veri akışında gecikmeler, kesintiler veya hatalar olabilir. Bu
          nedenle, sunulan bilgilerin anlık piyasa değerlerini tam olarak
          yansıtmadığı durumlar olabilir.
        </Text>

        <Text style={styles.sectionTitle}>3. Sorumluluğun Reddi</Text>
        <Text style={styles.paragraph}>
          Hizmet "olduğu gibi" sunulmaktadır. Hizmetin kesintisiz, hatasız veya
          güvenli olacağına dair açık veya zımni hiçbir garanti vermiyoruz.
        </Text>

        <View style={styles.divider} />

        {/* --- GİZLİLİK POLİTİKASI TR --- */}
        <Text style={styles.mainTitle}>Gizlilik Politikası (TR)</Text>
        <Text style={styles.paragraph}>
          Bu Gizlilik Politikası, KurCebinde ("biz", "bize" veya "bizim")
          mobil uygulamamızı ("Hizmet") kullandığınızda hakkınızdaki bilgileri
          nasıl topladığımızı, kullandığımızı ve paylaştığımızı açıklar.
        </Text>

        <Text style={styles.sectionTitle}>1. Topladığımız Bilgiler</Text>
        <Text style={styles.paragraph}>
          Uygulamamız, adınız, e-posta adresiniz veya telefon numaranız gibi
          sizi doğrudan tanımlayan kişisel bilgileri toplamaz ve sizden
          istemez. Uygulama, doğrudan kullanıcı bilgisi almaz.
        </Text>
        <Text style={styles.paragraph}>
          Ancak, Hizmeti kullandığınızda (özellikle üçüncü taraf hizmetler
          aracılığıyla) otomatik olarak belirli anonim veya yarı anonim
          bilgiler toplanabilir. Bu bilgiler şunları içerebilir:
        </Text>
        <Text style={styles.paragraph}>
          Cihaz Bilgileri: Mobil cihazınızın modeli, işletim sistemi sürümü,
          benzersiz cihaz tanımlayıcıları (Reklam Kimliği - IDFA veya AAID
          gibi) ve mobil ağ bilgileri.
        </Text>
        <Text style={styles.paragraph}>
          Kullanım Verileri: Hizmet içindeki etkileşimleriniz,
          görüntülediğiniz özellikler ve uygulama içi eylemleriniz hakkında
          bilgiler.
        </Text>

        <Text style={styles.sectionTitle}>2. Bilgileri Nasıl Kullanıyoruz</Text>
        <Text style={styles.paragraph}>
          Doğrudan kişisel bilgi toplamadığımız için, topladığımız (veya
          üçüncü taraf hizmetlerin topladığı) anonim verileri şu amaçlarla
          kullanırız:
        </Text>
        <Text style={styles.paragraph}>
          Hizmeti sağlamak, sürdürmek ve iyileştirmek. Hizmetin nasıl
          kullanıldığını anlamak ve analiz etmek. Reklamları göstermek ve
          etkinliğini ölçmek.
        </Text>

        <Text style={styles.sectionTitle}>3. Reklam Hizmetleri</Text>
        <Text style={styles.paragraph}>
          Hizmetimiz, Google AdMob gibi üçüncü taraf reklam ağlarından reklamlar
          gösterebilir. Uygulamamız doğrudan kişisel veri toplamazken, bu
          reklam hizmetleri çeşitli veriler toplayabilir.
        </Text>
        <Text style={styles.paragraph}>
          Bu hizmetler, ilgi alanlarınıza dayalı kişiselleştirilmiş reklamlar
          sunmak amacıyla cihazınızın reklam tanımlayıcısını ve kullanım
          verilerini toplayabilir ve kullanabilir. Bu reklam sağlayıcılarının
          veri toplama uygulamaları kendi gizlilik politikalarına tabidir.
        </Text>
        <Text style={styles.paragraph}>
          Daha fazla bilgi için ilgili reklam sağlayıcısının (örneğin, Google
          Reklamlar) resmi sitesini ve kullanım koşullarını incelemenizi
          öneririz.
        </Text>

        <Text style={styles.sectionTitle}>4. Üçüncü Taraf Hizmetler</Text>
        <Text style={styles.paragraph}>
          Hizmetimizin işlevselliğini desteklemek için (analitik veya reklam
          gibi) üçüncü taraf hizmetlerini kullanabiliriz. Bu üçüncü tarafların
          kendi gizlilik politikaları vardır ve uygulamalarından biz sorumlu
          değiliz.
        </Text>

        <Text style={styles.sectionTitle}>5. Güvenlik</Text>
        <Text style={styles.paragraph}>
          Topladığımız kişisel olmayan bilgileri korumak için makul adımlar
          atsak da, internet üzerinden hiçbir iletim yönteminin veya elektronik
          depolama yönteminin %100 güvenli olmadığını lütfen unutmayın.
        </Text>

        <Text style={styles.sectionTitle}>6. Çocukların Gizliliği</Text>
        <Text style={styles.paragraph}>
          Hizmetimiz 13 yaşın (veya ilgili yargı bölgesindeki eşdeğer minimum
          yaşın) altındaki çocuklara yönelik değildir. 13 yaşın altındaki
          çocuklardan bilerek kişisel bilgi toplamayız.
        </Text>

        <Text style={styles.sectionTitle}>7. Bu Politikadaki Değişiklikler</Text>
        <Text style={styles.paragraph}>
          Bu Gizlilik Politikasını zaman zaman güncelleyebiliriz. Değişiklik
          yaptığımızda, politikanın üst kısmındaki "Son Güncelleme" tarihini
          revize edeceğiz. Değişiklikleri periyodik olarak gözden geçirmenizi
          tavsiye ederiz.
        </Text>

        <Text style={styles.sectionTitle}>8. İletişim</Text>
        <Text style={styles.paragraph}>
          Bu Kullanım Şartları veya Gizlilik Politikası hakkında herhangi bir
          sorunuz veya endişeniz varsa, lütfen bizimle iletişime geçin:
        </Text>
        <Text
          style={[styles.paragraph, linkStyle]}
          onPress={() => handleLink('www.denizhansahin.com')}
        >
          www.denizhansahin.com
        </Text>

        <View style={styles.divider} />

        {/* --- TERMS OF USE ENG --- */}
        <Text style={styles.mainTitle}>Terms of Use and Disclaimer (ENG)</Text>
        <Text style={styles.paragraph}>
          By using this mobile application ("Service"), you agree to the
          following terms:
        </Text>

        <Text style={styles.sectionTitle}>1. Financial Disclaimer</Text>
        <Text style={styles.paragraph}>
          Informational Purposes Only: All financial data, currency exchange
          rates, charts, and other information provided within the Service are
          for general informational purposes only. This content should not be
          interpreted as financial advice, investment consultation, legal
          advice, or an offer to buy or sell any financial instrument.
        </Text>
        <Text style={styles.paragraph}>
          Transaction Responsibility: Users are solely responsible for any
          financial decisions or investments they make based on the data in
          this application. "KurCebinde" or its developers cannot be held
          liable for any loss, damage, or negative outcome arising from
          transactions made or decisions taken based on this data.
        </Text>
        <Text style={styles.paragraph}>
          Use for Financial Purposes: No data within the Service should be used
          for active trading, investment, or professional financial
          decision-making.
        </Text>

        <Text style={styles.sectionTitle}>2. Data Accuracy and Timeliness</Text>
        <Text style={styles.paragraph}>
          Data within the Service is obtained from third-party sources and is
          updated periodically. However, no guarantee is given as to the
          accuracy, completeness, reliability, or timeliness of the data.
        </Text>
        <Text style={styles.paragraph}>
          There may be delays, interruptions, or errors in the data stream.
          Therefore, the information presented may not always reflect the exact
          real-time market values.
        </Text>

        <Text style={styles.sectionTitle}>3. Disclaimer of Liability</Text>
        <Text style={styles.paragraph}>
          The Service is provided "as is". We make no warranties, express or
          implied, that the Service will be uninterrupted, error-free, or
          secure.
        </Text>

        <View style={styles.divider} />

        {/* --- PRIVACY POLICY ENG --- */}
        <Text style={styles.mainTitle}>Privacy Policy (ENG)</Text>
        <Text style={styles.paragraph}>
          Note: This is a translation of the original Privacy Policy. In case
          of any discrepancy, the Turkish (TR) version shall prevail.
        </Text>
        <Text style={styles.paragraph}>
          This Privacy Policy describes how KurCebinde ("we," "us," or "our")
          collects, uses, and shares information about you when you use our
          mobile application (the "Service").
        </Text>

        <Text style={styles.sectionTitle}>1. Information We Collect</Text>
        <Text style={styles.paragraph}>
          Our application does not collect and does not ask for personal
          information that directly identifies you, such as your name, email
          address, or phone number. The application does not directly take user
          information.
        </Text>
        <Text style={styles.paragraph}>
          However, certain anonymous or semi-anonymous information may be
          collected automatically when you use the Service (especially through
          third-party services). This information may include:
        </Text>
        <Text style={styles.paragraph}>
          Device Information: Model of your mobile device, operating system
          version, unique device identifiers (such as Advertising ID - IDFA or
          AAID), and mobile network information.
        </Text>
        <Text style={styles.paragraph}>
          Usage Data: Information about your interactions within the Service,
          features you view, and your in-app actions.
        </Text>

        <Text style={styles.sectionTitle}>2. How We Use Information</Text>
        <Text style={styles.paragraph}>
          Since we do not collect direct personal information, we use the
          anonymous data we collect (or that third-party services collect) to:
        </Text>
        <Text style={styles.paragraph}>
          Provide, maintain, and improve the Service. Understand and analyze
          how the Service is used. Display advertisements and measure their
          effectiveness.
        </Text>

        <Text style={styles.sectionTitle}>3. Advertising Services</Text>
        <Text style={styles.paragraph}>
          Our Service may display advertisements from third-party advertising
          networks, such as Google AdMob. While our application does not
          collect personal data directly, these advertising services may
          collect various data.
        </Text>
        <Text style={styles.paragraph}>
          These services may collect and use your device's advertising
          identifier and usage data to provide personalized ads based on your
          interests. The data collection practices of these ad providers are
          subject to their own privacy policies.
        </Text>
        <Text style={styles.paragraph}>
          We recommend that you review the official site and terms of use of
          the relevant advertising provider (e.g., Google Ads) for more
          information.
        </Text>

        <Text style={styles.sectionTitle}>4. Third-Party Services</Text>
        <Text style={styles.paragraph}>
          We may use third-party services (such as analytics or advertising) to
          support the functionality of our Service. These third parties have
          their own privacy policies, and we are not responsible for their
          practices.
        </Text>

        <Text style={styles.sectionTitle}>5. Security</Text>
        <Text style={styles.paragraph}>
          While we take reasonable steps to protect the non-personal
          information we collect, please note that no method of transmission
          over the internet or method of electronic storage is 100% secure.
        </Text>

        <Text style={styles.sectionTitle}>6. Children's Privacy</Text>
        <Text style={styles.paragraph}>
          Our Service is not directed to children under the age of 13 (or the
          equivalent minimum age in the relevant jurisdiction). We do not
          knowingly collect personal information from children under 13.
        </Text>

        <Text style={styles.sectionTitle}>7. Changes to This Policy</Text>
        <Text style={styles.paragraph}>
          We may update this Privacy Policy from time to time. When we make
          changes, we will revise the "Last Updated" date at the top of the
          policy. We encourage you to review the changes periodically.
        </Text>

        <Text style={styles.sectionTitle}>8. Contact Us</Text>
        <Text style={styles.paragraph}>
          If you have any questions or concerns about these Terms of Use or
          Privacy Policy, please contact us at:
        </Text>
        <Text
          style={[styles.paragraph, linkStyle]}
          onPress={() => handleLink('www.denizhansahin.com')}
        >
          www.denizhansahin.com
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// 3. Stiller (Hakkında sayfasına benzer)
const createStyles = (scheme: 'light' | 'dark') => {
  const colors = Colors[scheme];
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    // App Bar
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
      // Başlık uzun olabileceğinden
      flex: 1,
      textAlign: 'center',
      marginHorizontal: -20, // Geri butonuyla dengelensin
    },
    // İçerik Alanı
    contentContainer: {
      padding: 16,
      paddingBottom: 48, // En alta boşluk
    },
    lastUpdatedText: {
      fontSize: 12,
      fontStyle: 'italic',
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 24,
    },
    mainTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.text,
      marginTop: 16,
      marginBottom: 8,
    },
    paragraph: {
      fontSize: 16,
      color: colors.textSecondary,
      lineHeight: 24,
      marginBottom: 12,
    },
    divider: {
      height: 1,
      backgroundColor: colors.outline,
      marginVertical: 24,
    },
  });
};