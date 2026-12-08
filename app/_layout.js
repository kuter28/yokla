import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{
        headerStyle: { backgroundColor: '#fffaf5' },
        headerTintColor: '#30251e',
        headerShadowVisible: false,
        contentStyle: { backgroundColor: '#f7f5f2' },
      }}>
        <Stack.Screen name="index" options={{ title: 'Yokla' }} />
        <Stack.Screen name="details/[id]" options={{ title: 'Check-in detayı' }} />
        <Stack.Screen name="about" options={{ title: 'Hakkında' }} />
      </Stack>
    </>
  );
}

