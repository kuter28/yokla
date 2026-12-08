import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DetailsScreen() {
  const { id, name, location, category, note, date } = useLocalSearchParams();
  const router = useRouter();
  const hasDetails = typeof id === 'string' && typeof name === 'string' && typeof location === 'string';
  const visitDate = new Date(typeof date === 'string' ? date : '');

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {hasDetails ? (
          <View>
            <View style={styles.hero}>
              <Text style={styles.eyebrow}>BİR ZİYARET, BİR HATIRA</Text>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.location}>{location}</Text>
              <Text style={styles.category}>{typeof category === 'string' ? category : 'Diğer'}</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.label}>CHECK-IN TARİHİ</Text>
              <Text style={styles.value}>{Number.isNaN(visitDate.getTime()) ? 'Tarih belirtilmemiş' : visitDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</Text>
              <View style={styles.divider} />
              <Text style={styles.label}>ZİYARET NOTUM</Text>
              <Text style={styles.note}>{typeof note === 'string' && note.trim() ? note : 'Bu ziyaret için not eklenmemiş.'}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.value}>Check-in bilgisi bulunamadı.</Text>
            <Text style={styles.note}>Ana ekrandaki bir kaydı seçerek detaylarını görebilirsin.</Text>
          </View>
        )}
        <Pressable accessibilityRole="button" onPress={goBack} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Listeye dön</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, width: '100%', maxWidth: 620, alignSelf: 'center', paddingBottom: 40 },
  hero: { backgroundColor: '#fce9d9', padding: 24, borderRadius: 18, marginTop: 12, marginBottom: 20 },
  eyebrow: { color: '#96532f', fontSize: 11, fontWeight: '700', letterSpacing: 1.3 },
  name: { fontSize: 28, fontWeight: '700', color: '#30251e', marginTop: 22 },
  location: { fontSize: 16, color: '#80583e', marginTop: 9 },
  category: { alignSelf: 'flex-start', backgroundColor: '#fffaf5', color: '#9c3b10', paddingHorizontal: 13, paddingVertical: 7, borderRadius: 8, marginTop: 20, fontWeight: '600' },
  card: { padding: 22, borderRadius: 16, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e8e2db' },
  label: { fontSize: 11, fontWeight: '700', letterSpacing: 1, color: '#857467' },
  value: { fontSize: 18, fontWeight: '600', color: '#30251e', marginTop: 10 },
  divider: { height: 1, backgroundColor: '#eee8e1', marginVertical: 24 },
  note: { fontSize: 16, lineHeight: 26, color: '#65594f', marginTop: 10 },
  button: { backgroundColor: '#c94d13', alignItems: 'center', padding: 16, borderRadius: 12, marginTop: 24 },
  buttonText: { fontWeight: '700', color: '#fff', fontSize: 15 },
  pressed: { opacity: 0.7 },
});
