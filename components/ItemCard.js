import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ItemCard({ item, onOpen, onDelete }) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.name}, detayları aç`}
        onPress={() => onOpen(item)}
        style={({ pressed }) => [styles.body, pressed && styles.pressed]}
      >
        <View style={styles.topRow}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.date}>{new Date(item.date).toLocaleDateString('tr-TR')}</Text>
        </View>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.location}</Text>
        {item.note ? <Text numberOfLines={2} style={styles.note}>{item.note}</Text> : null}
        <Text style={styles.detail}>Detayları gör →</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.name} kaydını sil`}
        onPress={() => onDelete(item.id)}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
      >
        <Text style={styles.deleteText}>Sil</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e8e2db', borderRadius: 16, marginBottom: 12 },
  body: { padding: 18, paddingBottom: 12 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  category: { color: '#9c3b10', backgroundColor: '#fff0e5', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 7, fontSize: 12, fontWeight: '600' },
  date: { fontSize: 12, color: '#7d7167' },
  name: { fontSize: 19, fontWeight: '700', color: '#30251e', marginTop: 12 },
  location: { fontSize: 14, color: '#75695f', marginTop: 5 },
  note: { fontSize: 14, lineHeight: 21, color: '#65594f', marginTop: 12 },
  detail: { color: '#b34412', fontWeight: '600', marginTop: 14, fontSize: 13 },
  deleteButton: { alignSelf: 'flex-end', paddingVertical: 12, paddingHorizontal: 20, marginRight: 4, marginBottom: 4 },
  deleteText: { fontSize: 14, color: '#a03d34' },
  pressed: { opacity: 0.65 },
});
