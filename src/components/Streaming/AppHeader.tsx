import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Appbar, Searchbar } from 'react-native-paper';
import { useTheme } from '../../theme/ThemeContext';
import { Colors, Spacing } from '../../theme/Variables';
import SpredLogo from '../Logo/SpredLogo';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

interface AppHeaderProps {
  title?: string;
  onSearchPress?: () => void;
  onProfilePress?: () => void;
  onTabChange?: (tab: string) => void;
  activeTab?: string;
  navigation?: any;
  onSearchQueryChange?: (query: string) => void;
}

const TABS = [
  'ORIGINALS', 'MOVIES', 'SERIES', 'RELIGION', 'LIVE', 'SHORTS',
  'SPORTS', 'NEWS', 'MUSIC', 'COMEDY', 'DRAMA', 'DOCUMENTARY', 'KIDS'
];

export const AppHeader: React.FC<AppHeaderProps> = ({
  title = 'SPRED',
  onSearchPress,
  onProfilePress,
  onTabChange,
  activeTab = 'ORIGINALS',
  navigation,
  onSearchQueryChange,
}) => {
  const { colors } = useTheme();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleTabPress = (tab: string) => {
    // Handle navigation for category tabs
    if (navigation) {
      const categoryMap: Record<string, string> = {
        'ORIGINALS': 'ORIGINALS',
        'MOVIES': 'MOVIES',
        'SERIES': 'SERIES',
        'RELIGION': 'RELIGION',
        'LIVE': 'LIVE',
        'SHORTS': 'SHORTS',
        'SPORTS': 'SPORTS',
        'NEWS': 'NEWS',
        'MUSIC': 'MUSIC',
        'COMEDY': 'COMEDY',
        'DRAMA': 'DRAMA',
        'DOCUMENTARY': 'DOCUMENTARY',
        'KIDS': 'KIDS'
      };

      const categoryName = categoryMap[tab];
      if (categoryName) {
        // Special handling for LIVE category - use enhanced live category screen
        if (categoryName === 'LIVE') {
          navigation.navigate('EnhancedLiveCategoryScreen', { category: categoryName });
          return;
        }
        navigation.navigate('SimpleCategoryScreen', { category: categoryName });
        return;
      }

      // Handle CATEGORIES tab - navigate to categories list
      if (tab === 'CATEGORIES') {
        navigation.navigate('CategoryScreen', { categoryId: 'ALL' });
        return;
      }
    }

    onTabChange?.(tab);
  };

  if (isSearchFocused) {
    return (
      <View style={[styles.searchContainer, { backgroundColor: colors.background }]}>
        <Searchbar
          placeholder="Search movies, series..."
          placeholderTextColor={colors.textMuted}
          onChangeText={(text) => {
            setSearchQuery(text);
            onSearchQueryChange?.(text);
          }}
          value={searchQuery}
          style={[styles.searchBar, { backgroundColor: colors.surface }]}
          inputStyle={[styles.searchInput, { color: colors.text }]}
          iconColor={colors.text}
          onIconPress={() => {
            setIsSearchFocused(false);
            setSearchQuery('');
            onSearchQueryChange?.('');
          }}
          autoFocus
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top App Bar */}
      <View style={[styles.appbar, { backgroundColor: colors.background }]}>
        <View style={styles.logoContainer}>
          <SpredLogo width={32} height={37} />
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={() => setIsSearchFocused(true)}
            style={styles.actionButton}
          >
            <Icon name={ICONS.SEARCH} size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation?.navigate('Main', { screen: 'ProfileStack', params: { screen: 'Notifications' } })}
            style={styles.actionButton}
          >
            <Icon name={ICONS.BELL} size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tab Navigation */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.tabContainer, { justifyContent: 'center' }]}
      >
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && [styles.activeTab, { borderColor: Colors.primary500 }],
            ]}
            onPress={() => handleTabPress(tab)}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === tab ? Colors.primary500 : colors.textSecondary },
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
        <View style={styles.endPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0A0A0A',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    minHeight: 100,
    zIndex: 1000,
    position: 'relative',
  },
  appbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    zIndex: 1001,
    marginTop: 0
    , // Move closer to status bar
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginLeft: Spacing.md,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingTop: 3,
    paddingBottom: 2,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    height: 25,
  },
  tab: {
    marginRight: Spacing.lg,
    paddingBottom: 1,
    borderBottomWidth: 2,
    borderColor: 'transparent',
    minWidth: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    borderColor: Colors.primary500,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  searchContainer: {
    padding: Spacing.md,
    backgroundColor: '#0A0A0A',
  },
  searchBar: {
    elevation: 2,
    borderRadius: 8,
    backgroundColor: '#1A1A1A',
  },
  searchInput: {
    fontSize: 16,
    color: '#fff',
  },
  endPadding: {
    width: Spacing.md,
  },
});