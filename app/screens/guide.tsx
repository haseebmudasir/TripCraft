import { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, router } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { itineraryStyles } from '../../assets/styles/itinerary.styles';
import { CITY_DATA, CATEGORY_ICONS, Place } from '../../constants/placesData';

const STORAGE_KEY = '@tripcraft_saved_trips';
const DAY_BG = ['#EBF5FF', '#EDF7EE', '#FFF8E6', '#F5EDFF', '#FFE8E8', '#E8FBFF', '#FFF0E8'];
const DAY_FG = ['#1565C0', '#2E7D32', '#E65100', '#6A1B9A', '#C62828', '#00838F', '#BF360C'];

const INTEREST_CATEGORY_MAP: Record<string, string[]> = {
  Culture: ['landmark', 'museum'],
  Food: ['food'],
  Nature: ['nature'],
  Adventure: ['adventure', 'nature'],
  Shopping: ['shopping'],
  Religious: ['religious'],
  History: ['museum', 'landmark'],
};

function buildItinerary(places: Place[], days: number, interests: string, pace: string) {
  const interestList = interests.split(', ').filter(Boolean);
  const scored = places.map((p) => {
    let score = 1;
    interestList.forEach((interest) => {
      const cats = INTEREST_CATEGORY_MAP[interest] || [];
      if (cats.includes(p.category)) score += 2;
    });
    return { ...p, score };
  });
  scored.sort((a, b) => b.score - a.score);

  const placesPerDay = pace === 'relaxed' ? 2 : pace === 'packed' ? 5 : 3;
  const totalNeeded = days * placesPerDay;
  let pool = [...scored];
  while (pool.length < totalNeeded) pool = [...pool, ...scored];
  const selected = pool.slice(0, totalNeeded);

  const DAY_THEMES = [
    'Explore the Highlights', 'Hidden Gems & Local Life', 'Culture & Heritage',
    'Nature & Outdoors', 'Food & Shopping', 'History & Spirituality', 'Adventure Day',
    'Relaxed Sightseeing', 'Arts & Museums', 'City Walk & Bazaars',
    'Scenic Spots', 'Local Experiences', 'Off the Beaten Path', 'Final Discoveries',
  ];

  return Array.from({ length: days }, (_, d) => ({
    day: d + 1,
    theme: DAY_THEMES[d % DAY_THEMES.length],
    places: selected.slice(d * placesPerDay, (d + 1) * placesPerDay),
  }));
}

export default function GuideScreen() {
  const { theme } = useTheme();
  const styles = itineraryStyles(theme);
  const { destination, days, interests, pace } = useLocalSearchParams<{
    destination: string; days: string; interests: string; pace: string;
  }>();

  const [activeDay, setActiveDay] = useState(0);
  const [saved, setSaved] = useState(false);

  const cityKey = Object.keys(CITY_DATA).find(
    (k) => k.toLowerCase() === (destination || '').toLowerCase()
  );
  const cityData = cityKey ? CITY_DATA[cityKey] : null;

  const itinerary = useMemo(() => {
    if (!cityData) return [];
    return buildItinerary(cityData.places, parseInt(days || '1'), interests || '', pace || 'moderate');
  }, [cityData, days, interests, pace]);

  const handleSave = async () => {
    if (saved) return;
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      const newTrip = {
        id: Date.now().toString(),
        destination: cityKey || destination,
        days: parseInt(days || '1'),
        interests,
        pace,
        itinerary: { overview: cityData?.overview, tips: cityData?.tips, itinerary },
        savedAt: new Date().toISOString(),
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([newTrip, ...existing]));
      setSaved(true);
      Alert.alert('Saved! ✅', 'Your trip plan has been saved.');
    } catch {
      Alert.alert('Error', 'Could not save the trip.');
    }
  };

  if (!cityData) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <Ionicons name="map-outline" size={56} color={theme.textLight} />
        <Text style={[styles.errorTitle, { marginTop: 16 }]}>City not in our guide yet</Text>
        <Text style={[styles.errorMsg, { textAlign: 'center', marginHorizontal: 24 }]}>
          We currently cover: Islamabad, Lahore, Karachi, Hunza, Murree, Swat, Quetta, and Multan.
        </Text>
        <TouchableOpacity
          style={[styles.retryBtn, { backgroundColor: theme.primary, marginTop: 20 }]}
          onPress={() => router.back()}
        >
          <Text style={styles.retryText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const dayData = itinerary[activeDay];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.primary, (theme as any).primaryLight || theme.primary]}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{cityKey || destination}</Text>
          <Text style={styles.headerSub}>{days} days · {pace} pace</Text>
        </View>
        <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={(theme as any).accent || '#F5A623'}
          />
        </TouchableOpacity>
      </LinearGradient>

      <View style={[styles.overviewCard, {
        backgroundColor: theme.primary + '12',
        borderLeftColor: (theme as any).accent || '#F5A623',
      }]}>
        <Text style={[styles.overviewText, { color: theme.text }]}>{cityData.overview}</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayTabsContainer}
        contentContainerStyle={{ paddingHorizontal: 14 }}>
        {itinerary.map((d, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.dayTab, activeDay === i && styles.dayTabActive]}
            onPress={() => setActiveDay(i)}
          >
            <Text style={[styles.dayTabText, activeDay === i && styles.dayTabTextActive]}>Day {d.day}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {dayData && (
          <>
            <View style={[styles.dayThemeBadge, { backgroundColor: DAY_BG[activeDay % DAY_BG.length] }]}>
              <Text style={[styles.dayThemeText, { color: DAY_FG[activeDay % DAY_FG.length] }]}>
                📍 Day {dayData.day}: {dayData.theme}
              </Text>
            </View>
            {dayData.places.map((place: any, i: number) => (
              <PlaceCard key={i} place={place} theme={theme} styles={styles}
                accentColor={DAY_FG[activeDay % DAY_FG.length]} />
            ))}
          </>
        )}
        {activeDay === 0 && cityData.tips.length > 0 && (
          <View style={[styles.tipsCard, {
            backgroundColor: ((theme as any).accent || '#F5A623') + '15',
            borderLeftColor: (theme as any).accent || '#F5A623',
          }]}>
            <Text style={styles.tipsTitle}>✈️ Travel Tips for {cityKey}</Text>
            {cityData.tips.map((tip, i) => (
              <Text key={i} style={styles.tipItem}>• {tip}</Text>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function PlaceCard({ place, theme, styles, accentColor }: any) {
  const [expanded, setExpanded] = useState(false);
  const iconName = CATEGORY_ICONS[place.category] || CATEGORY_ICONS.default;

  return (
    <TouchableOpacity style={styles.placeCard} onPress={() => setExpanded(!expanded)} activeOpacity={0.85}>
      <View style={styles.placeRow}>
        <View style={[styles.placeIconWrap, { backgroundColor: accentColor + '18' }]}>
          <Ionicons name={iconName as any} size={20} color={accentColor} />
        </View>
        <View style={styles.placeInfo}>
          <View style={styles.placeHeaderRow}>
            <Text style={styles.placeName}>{place.name}</Text>
            <Text style={[styles.placeTime, { color: (theme as any).accent || accentColor }]}>{place.duration}</Text>
          </View>
          <Text style={styles.placeMeta}>
            {place.category.charAt(0).toUpperCase() + place.category.slice(1)} · {place.entryFee}
          </Text>
        </View>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={16} color={theme.textLight} />
      </View>
      {expanded && (
        <View style={styles.expandedSection}>
          <Text style={styles.placeDesc}>{place.description}</Text>
          {place.tip && (
            <View style={styles.placeTipRow}>
              <Ionicons name="bulb-outline" size={14} color={(theme as any).accent || accentColor} />
              <Text style={styles.placeTip}>{place.tip}</Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}