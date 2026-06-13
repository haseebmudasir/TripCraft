import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { tripCardStyles } from '../assets/styles/home.styles';

export default function TripCard({ trip, onDelete }) {
  const { theme } = useTheme();
  const styles = tripCardStyles(theme);

  const date = new Date(trip.savedAt).toLocaleDateString('en-PK', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push({ pathname: '/trip/[id]', params: { id: trip._id || trip.id, tripData: JSON.stringify(trip) } })}
      activeOpacity={0.85}
    >
      <View style={styles.row}>
        <View style={[styles.iconWrap, { backgroundColor: theme.primary }]}>
          <Ionicons name="compass" size={24} color="#FFFFFF" />
        </View>

        <View style={styles.info}>
          <Text style={styles.destination}>{trip.destination}</Text>
          <Text style={styles.meta}>{trip.days} days · {trip.pace} pace</Text>
          <Text style={styles.date}>Saved {date}</Text>
        </View>

        {onDelete && (
          <TouchableOpacity onPress={() => onDelete(trip._id || trip.id)} style={styles.deleteBtn}>
            <Ionicons name="trash-outline" size={18} color={theme.danger} />
          </TouchableOpacity>
        )}
      </View>

      {trip.interests && (
        <Text style={styles.interests} numberOfLines={1}>
          {trip.interests}
        </Text>
      )}
    </TouchableOpacity>
  );
}
