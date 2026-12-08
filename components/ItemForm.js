import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { categories } from '../data/initialData';
import CategoryFilter from './CategoryFilter';

export default function ItemForm({ onAdd, onCancel }) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  function handleSubmit() {
    if (!name.trim() || !location.trim()) {
      setError('Mekân adını ve konumunu doldurmalısın.');
      return;
    }
    onAdd({ name: name.trim(), location: location.trim(), category, note: note.trim() });
  }

  return (
    <View style={styles.form}>
      <Text style={styles.title}>Yeni check-in</Text>
      <Text style={styles.label}>Mekân adı</Text>
      <TextInput accessibilityLabel="Mekân adı" style={styles.input} placeholder="Örn. Sahil Kafe" placeholderTextColor="#8b8077" value={name} onChangeText={setName} maxLength={70} />
      <Text style={styles.label}>Konum</Text>
      <TextInput accessibilityLabel="Konum" style={styles.input} placeholder="Örn. Atakum, Samsun" placeholderTextColor="#8b8077" value={location} onChangeText={setLocation} maxLength={100} />
      <Text style={styles.label}>Kategori</Text>
      <CategoryFilter options={categories} selected={category} onSelect={setCategory} />
      <Text style={styles.label}>Notun (isteğe bağlı)</Text>
      <TextInput accessibilityLabel="Notun (isteğe bağlı)" style={[styles.input, styles.note]} placeholder="Burada neler yaptın?" placeholderTextColor="#8b8077" value={note} onChangeText={setNote} multiline maxLength={300} />
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      <View style={styles.buttons}>
        <Pressable accessibilityRole="button" onPress={onCancel} style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}>
          <Text style={styles.cancelText}>Vazgeç</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={handleSubmit} style={({ pressed }) => [styles.submit, pressed && styles.pressed]}>
          <Text style={styles.submitText}>Kaydet</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e8e2db', borderRadius: 16, padding: 18, marginBottom: 20 },
  title: { fontSize: 20, color: '#30251e', fontWeight: '700', marginBottom: 4 },
  label: { fontSize: 13, color: '#65594f', fontWeight: '600', marginTop: 16, marginBottom: 7 },
  input: { borderWidth: 1, borderColor: '#dcd5ce', borderRadius: 10, padding: 12, fontSize: 15, color: '#30251e', backgroundColor: '#fff' },
  note: { minHeight: 90, textAlignVertical: 'top' },
  error: { color: '#a03d34', marginTop: 12, fontSize: 13 },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 18 },
  cancel: { flex: 1, padding: 14, alignItems: 'center', borderRadius: 10, backgroundColor: '#f1eee9' },
  cancelText: { color: '#65594f', fontWeight: '600' },
  submit: { flex: 1, padding: 14, alignItems: 'center', borderRadius: 10, backgroundColor: '#c94d13' },
  submitText: { color: '#fff', fontWeight: '700' },
  pressed: { opacity: 0.7 },
});

