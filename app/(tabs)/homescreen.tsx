import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import { homeStyles } from '../../assets/styles/home.styles';

const INTERESTS = ['Culture', 'Food', 'Nature', 'Adventure', 'Shopping', 'Religious', 'History'];
const PACES = [
  { key: 'relaxed', label: 'Relaxed', icon: 'leaf-outline', desc: '2–3 places/day' },
  { key: 'moderate', label: 'Moderate', icon: 'walk-outline', desc: '3–4 places/day' },
  { key: 'packed', label: 'Packed', icon: 'flash-outline', desc: '5+ places/day' },
];
const POPULAR = ['Islamabad', 'Lahore', 'Karachi', 'Hunza', 'Murree', 'Swat', 'Quetta', 'Multan'];
const DAY_OPTIONS = ['1', '2', '3', '5', '7'];

export default function HomeScreen() {
  const { theme } = useTheme();
  const styles = homeStyles(theme);
  const { user } = useAuth();

  const [destination, setDestination] = useState('');
  const [days, setDays] = useState('3');
  const [selectedInterests, setSelectedInterests] = useState(['Culture']);
  const [pace, setPace] = useState('moderate');

  const toggleInterest = (item) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleGenerate = () => {
    if (!destination.trim()) { Alert.alert('Missing destination', 'Please enter a city to visit.'); return; }
    const d = parseInt(days);
    if (!d || d < 1 || d > 14) { Alert.alert('Invalid days', 'Please enter between 1 and 14 days.'); return; }

    router.push({
  pathname: '/screens/guide',  // was '/screens/generate'
  params: {
    destination: destination.trim(),
    days: String(d),
    interests: selectedInterests.join(', '),
    pace,
  },
});
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[theme.primary, theme.primaryLight || theme.primary]} style={styles.header}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.greeting}>Hello, {user?.username || user?.name || 'Traveler'} 👋</Text>
              <Text style={styles.headerTitle}>Where to next?</Text>
            </View>
            <Ionicons name="compass" size={42} color={theme.accent} />
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Destination */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Destination</Text>
            <View style={styles.inputRow}>
              <Ionicons name="location-outline" size={20} color={theme.accent} style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                value={destination}
                onChangeText={setDestination}
                placeholder="e.g. Islamabad, Lahore, Hunza"
                placeholderTextColor={theme.textLight}
              />
            </View>
          </View>

          {/* Days */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Number of Days</Text>
            <View style={styles.daysRow}>
              {DAY_OPTIONS.map((d) => (
                <TouchableOpacity
                  key={d}
                  style={[styles.dayChip, days === d && styles.dayChipActive]}
                  onPress={() => setDays(d)}
                >
                  <Text style={[styles.dayChipText, days === d && styles.dayChipTextActive]}>{d}d</Text>
                </TouchableOpacity>
              ))}
              <TextInput
                style={styles.daysCustomInput}
                value={!DAY_OPTIONS.includes(days) ? days : ''}
                onChangeText={setDays}
                keyboardType="numeric"
                maxLength={2}
                placeholder="Other"
                placeholderTextColor={theme.textLight}
              />
            </View>
          </View>

          {/* Interests */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Interests</Text>
            <View style={styles.chipsWrap}>
              {INTERESTS.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, selectedInterests.includes(item) && styles.chipActive]}
                  onPress={() => toggleInterest(item)}
                >
                  <Text style={[styles.chipText, selectedInterests.includes(item) && styles.chipTextActive]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Pace */}
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Travel Pace</Text>
            <View style={styles.paceRow}>
              {PACES.map((p) => (
                <TouchableOpacity
                  key={p.key}
                  style={[styles.paceCard, pace === p.key && styles.paceCardActive]}
                  onPress={() => setPace(p.key)}
                >
                  <Ionicons name={p.icon} size={22} color={pace === p.key ? '#FFFFFF' : theme.textLight} />
                  <Text style={[styles.paceLabel, pace === p.key && styles.paceLabelActive]}>{p.label}</Text>
                  <Text style={[styles.paceDesc, pace === p.key && styles.paceDescActive]}>{p.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Popular */}
          <Text style={styles.popularTitle}>Popular in Pakistan</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.popularScroll}>
            {POPULAR.map((city) => (
              <TouchableOpacity key={city} style={styles.popularChip} onPress={() => setDestination(city)}>
                <Ionicons name="location" size={13} color={theme.primary} />
                <Text style={styles.popularText}>{city}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Generate Button */}
          <TouchableOpacity style={styles.generateBtn} onPress={handleGenerate} activeOpacity={0.85}>
            <LinearGradient
              colors={[theme.accent || '#F5A623', '#E8941A']}
              style={styles.generateGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="sparkles" size={20} color="#FFFFFF" />
              <Text style={styles.generateText}>Plan my Trip</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
