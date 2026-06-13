import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function NoTripsFound() {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <Ionicons name="bookmark-outline" size={60} color={theme.textLight} />
      <Text style={[styles.title, { color: theme.text }]}>No saved trips yet</Text>
      <Text style={[styles.sub, { color: theme.textLight }]}>
        Generate an itinerary on the Home tab and save it here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  title: { fontSize: 20, fontWeight: '700', marginTop: 16 },
  sub: { fontSize: 14, textAlign: 'center', marginTop: 8, lineHeight: 22 },
});
