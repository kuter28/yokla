import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>Yokla</Text>
        <Text style={styles.subtitle}>Gittiğin yerleri hatırla.</Text>
        <View style={styles.card}>
          <Text style={styles.title}>Bu uygulama ne yapar?</Text>
          <Text style={styles.text}>Ziyaret ettiğin yerleri check-in olarak kaydedebilir, kısa notlar ekleyebilir ve önceki ziyaretlerine göz atabilirsin.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.title}>Nasıl kullanılır?</Text>
          <Text style={styles.text}>1. Ana ekranda Check-in yap butonuna dokun.</Text>
          <Text style={styles.text}>2. Mekânı, konumu ve kategoriyi seçip kaydet.</Text>
          <Text style={styles.text}>3. Arama veya kategori filtresiyle kayıtlarını bul. Bir kayda dokunarak detayını açabilir, Sil butonuyla kaldırabilirsin.</Text>
        </View>
        <Text style={styles.author}>Hazırlayan: Erkut Saner Kara - 230202034</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, paddingBottom: 40, width: '100%', maxWidth: 620, alignSelf: 'center' },
  brand: { fontSize: 32, fontWeight: '700', color: '#bd4812', marginTop: 18 },
  subtitle: { fontSize: 17, color: '#75695f', marginTop: 8, marginBottom: 28 },
  card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e8e2db', borderRadius: 16, padding: 20, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '700', color: '#30251e' },
  text: { fontSize: 15, lineHeight: 24, color: '#65594f', marginTop: 10 },
  author: { fontSize: 15, lineHeight: 24, color: '#65594f', marginTop: 8 },
});

