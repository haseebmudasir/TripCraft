import { Stack } from 'expo-router';
import { AuthProvider } from '../hooks/useAuth';
import { ThemeProvider } from '../context/ThemeContext';
import SafeScreen from '../components/SafeScreen';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SafeScreen>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="trip/[id]" options={{ animation: 'slide_from_bottom' }} />
          </Stack>
        </SafeScreen>
      </AuthProvider>
    </ThemeProvider>
  );
}
