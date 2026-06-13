import { useEffect, useState } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../context/ThemeContext';
import { savedStyles } from '../../assets/styles/itinerary.styles';
import TripCard from '../../components/TripCard';
import NoTripsFound from '../../components/NoTripsFound';

const STORAGE_KEY = '@tripcraft_saved_trips';

export default function SavedScreen() {
  const { theme } = useTheme();
  const styles = savedStyles(theme);

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect: Load saved trips from local storage on screen focus
  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setTrips(JSON.parse(raw));
    } catch (e) {
      console.log('Load trips error:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (tripId) => {
    Alert.alert('Remove Trip', 'Remove this saved trip?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          const updated = trips.filter((t) => t.id !== tripId);
          setTrips(updated);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saved Trips</Text>
        <Text style={styles.headerSub}>{trips.length} itinerar{trips.length === 1 ? 'y' : 'ies'}</Text>
      </View>

      {loading ? null : trips.length === 0 ? (
        <NoTripsFound />
      ) : (
        <FlatList
          data={trips}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TripCard trip={item} onDelete={handleDelete} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
