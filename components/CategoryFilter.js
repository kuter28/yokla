import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

export default function CategoryFilter({ options, selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
      {options.map((category) => (
        <Pressable
          key={category}
          accessibilityRole="button"
          accessibilityState={{ selected: selected === category }}
          onPress={() => onSelect(category)}
          style={({ pressed }) => [styles.chip, selected === category && styles.active, pressed && styles.pressed]}
        >
          <Text style={[styles.label, selected === category && styles.activeLabel]}>{category}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { gap: 8, paddingVertical: 4 },
  chip: { paddingHorizontal: 17, paddingVertical: 11, borderRadius: 22, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e6e0d9' },
  active: { backgroundColor: '#c94d13', borderColor: '#c94d13' },
  label: { color: '#675c53', fontSize: 14, fontWeight: '600' },
  activeLabel: { color: '#fff' },
  pressed: { opacity: 0.7 },
});
