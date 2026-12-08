import { useState } from 'react';
import { FlatList, Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryFilter from '../components/CategoryFilter';
import ItemCard from '../components/ItemCard';
import ItemForm from '../components/ItemForm';
import { categories, initialData } from '../data/initialData';

export default function HomeScreen() {
  const router = useRouter();
  const [checkIns, setCheckIns] = useState(initialData);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [showForm, setShowForm] = useState(false);

  const filteredCheckIns = checkIns.filter((item) => {
    const matchesCategory = selectedCategory === 'Tümü' || item.category === selectedCategory;
    const searchText = search.trim().toLocaleLowerCase('tr-TR');
    const matchesSearch = `${item.name} ${item.location}`.toLocaleLowerCase('tr-TR').includes(searchText);
    return matchesCategory && matchesSearch;
  });

  function addCheckIn(values) {
    const newCheckIn = { ...values, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, date: new Date().toISOString() };
    setCheckIns((previous) => [newCheckIn, ...previous]);
    setShowForm(false);
    setSearch('');
    setSelectedCategory('Tümü');
    Keyboard.dismiss();
  }

  function deleteCheckIn(id) {
    setCheckIns((previous) => previous.filter((item) => item.id !== id));
  }

  function openDetails(item) {
    router.push({ pathname: '/details/[id]', params: { ...item } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.content}
          data={filteredCheckIns}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => <ItemCard item={item} onOpen={openDetails} onDelete={deleteCheckIn} />}
          ListHeaderComponent={
            <View>
              <View style={styles.headingRow}>
                <Text style={styles.eyebrow}>MEKÂN GÜNLÜĞÜM</Text>
                <Pressable accessibilityRole="button" onPress={() => router.push('/about')} style={({ pressed }) => [styles.about, pressed && styles.pressed]}>
                  <Text style={styles.aboutText}>Hakkında</Text>
                </Pressable>
              </View>
              <Text style={styles.title}>Nereye uğradın?</Text>
              <Text style={styles.subtitle}>Gezdiğin yerler, biriken anılar.</Text>
              <View style={styles.summary}>
                <View>
                  <Text style={styles.count}>{checkIns.length}</Text>
                  <Text style={styles.countLabel}>toplam check-in</Text>
                </View>
                <Pressable accessibilityRole="button" onPress={() => setShowForm(!showForm)} style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}>
                  <Text style={styles.addText}>{showForm ? 'Formu kapat' : '+ Check-in yap'}</Text>
                </Pressable>
              </View>
              {showForm && <ItemForm onAdd={addCheckIn} onCancel={() => setShowForm(false)} />}
              <TextInput accessibilityLabel="Mekân veya konum ara" style={styles.search} placeholder="Mekân veya konum ara..." placeholderTextColor="#8b8077" value={search} onChangeText={setSearch} />
              <CategoryFilter options={['Tümü', ...categories]} selected={selectedCategory} onSelect={setSelectedCategory} />
              <View style={styles.listHeading}>
                <Text style={styles.sectionTitle}>Check-in’lerim</Text>
                <Text style={styles.resultCount}>{filteredCheckIns.length} kayıt</Text>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>{checkIns.length === 0 ? 'Henüz check-in yok' : 'Eşleşen mekân bulunamadı'}</Text>
              <Text style={styles.emptyText}>{checkIns.length === 0 ? 'İlk ziyaretini eklemek için Check-in yap butonuna dokun.' : 'Arama metnini veya seçtiğin kategoriyi değiştirebilirsin.'}</Text>
            </View>
          }
          ListFooterComponent={<Text style={styles.footer}>Her ziyaretin küçük bir hatırası.</Text>}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { width: '100%', maxWidth: 620, alignSelf: 'center' },
  content: { padding: 20, paddingBottom: 32 },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  eyebrow: { fontSize: 11, letterSpacing: 1.5, fontWeight: '700', color: '#a94316' },
  about: { paddingVertical: 12, paddingLeft: 12 },
  aboutText: { fontSize: 13, color: '#75695f' },
  title: { fontSize: 30, fontWeight: '700', color: '#30251e', marginTop: 8 },
  subtitle: { fontSize: 15, color: '#75695f', marginTop: 8 },
  summary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginVertical: 24, backgroundColor: '#fce9d9', padding: 18, borderRadius: 16 },
  count: { fontSize: 28, fontWeight: '700', color: '#8c370f' },
  countLabel: { fontSize: 12, color: '#8c5337', marginTop: 2 },
  addButton: { backgroundColor: '#c94d13', paddingHorizontal: 16, paddingVertical: 14, borderRadius: 10 },
  addText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  search: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e6e0d9', padding: 14, borderRadius: 12, fontSize: 15, color: '#30251e', marginBottom: 12 },
  listHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24, marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#30251e' },
  resultCount: { fontSize: 13, color: '#75695f' },
  empty: { padding: 28, alignItems: 'center', backgroundColor: '#fff', borderRadius: 16 },
  emptyTitle: { fontSize: 17, fontWeight: '600', color: '#30251e', textAlign: 'center' },
  emptyText: { fontSize: 14, color: '#75695f', textAlign: 'center', lineHeight: 22, marginTop: 10 },
  footer: { textAlign: 'center', color: '#86796d', fontSize: 12, marginTop: 16 },
  pressed: { opacity: 0.7 },
});
