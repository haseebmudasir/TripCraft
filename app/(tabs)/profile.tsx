import { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import { profileStyles } from '../../assets/styles/itinerary.styles';
import { THEMES } from '../../constants/colors';

const STORAGE_KEY = '@tripcraft_saved_trips';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { theme, themeName, changeTheme } = useTheme();
  const styles = profileStyles(theme);

  const [tripCount, setTripCount] = useState(0);
  const [cityCount, setCityCount] = useState(0);
  const [totalDays, setTotalDays] = useState(0);

  // useEffect: Load trip stats for profile
  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const trips = JSON.parse(raw);
        setTripCount(trips.length);
        setCityCount(new Set(trips.map((t) => t.destination)).size);
        setTotalDays(trips.reduce((acc, t) => acc + (t.days || 0), 0));
      }
    } catch (e) {
      console.log('Stats load error:', e);
    }
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  const initials = user?.username || user?.name
    ? (user.username || user.name).split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : '??';

  const stats = [
    { label: 'Saved Trips', value: tripCount, icon: 'bookmark' },
    { label: 'Cities', value: cityCount, icon: 'location' },
    { label: 'Total Days', value: totalDays, icon: 'calendar' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <LinearGradient colors={[theme.primary, theme.primaryLight || theme.primary]} style={styles.header}>
        <View style={[styles.avatarWrap, { backgroundColor: theme.accent || '#F5A623' }]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.name}>{user?.username || user?.name || 'Traveler'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsRow}>
        {stats.map((s) => (
          <View key={s.label} style={styles.statCard}>
            <Ionicons name={s.icon} size={20} color={theme.primary} />
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Theme Picker */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Theme</Text>
        <View style={styles.themeGrid}>
          {Object.entries(THEMES).map(([name, t]) => (
            <TouchableOpacity
              key={name}
              style={[
                styles.themeChip,
                { borderColor: t.primary, backgroundColor: themeName === name ? t.primary : 'transparent' },
              ]}
              onPress={() => changeTheme(name)}
            >
              <Text style={[styles.themeChipText, { color: themeName === name ? '#FFFFFF' : t.primary }]}>
                {name.charAt(0).toUpperCase() + name.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Menu */}
      <View style={styles.section}>
        {[
          { icon: 'bookmark-outline', label: 'My Saved Trips' },
          { icon: 'settings-outline', label: 'Preferences' },
          { icon: 'help-circle-outline', label: 'Help & Support' },
          { icon: 'information-circle-outline', label: 'About TripCraft' },
        ].map((item, idx, arr) => (
          <TouchableOpacity
            key={item.label}
            style={[styles.menuItem, idx === arr.length - 1 && { borderBottomWidth: 0 }]}
          >
            <Ionicons name={item.icon} size={22} color={theme.primary} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.textLight} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={[styles.logoutBtn, { borderColor: theme.danger + '40' }]}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={20} color={theme.danger} />
        <Text style={[styles.logoutText, { color: theme.danger }]}>Sign Out</Text>
      </TouchableOpacity>

      <Text style={styles.versionText}>TripCraft v1.0.0</Text>
    </ScrollView>
  );
}
