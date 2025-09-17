/**
 * Category Demo Screen
 *
 * A demo screen showcasing the new category components that follow SPRED brand design.
 * This screen demonstrates CategoryTabs, CategorySelector, and CategoryChip components
 * in a real-world context.
 *
 * @author SPRED Development Team
 * @version 1.0.0
 */

import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CustomText } from '../../components/CustomText/CustomText';
import { CategoryTabs } from '../../components/CategoryTabs';
import { CategorySelector } from '../../components/CategorySelector';
import { CategoryChip } from '../../components/CategoryChip';
import { useTheme } from '../../theme';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

// Mock category data
const MOCK_CATEGORIES = [
  {
    id: 'original',
    name: 'ORIGINAL',
    displayName: 'Original Content',
    icon: ICONS.STAR,
    color: '#F45303',
  },
  {
    id: 'movies',
    name: 'MOVIES',
    displayName: 'Movies',
    icon: ICONS.PLAY_CIRCLE_FILLED,
    color: '#2196F3',
  },
  {
    id: 'series',
    name: 'SERIES',
    displayName: 'TV Series',
    icon: ICONS.LIVE_TV,
    color: '#9C27B0',
  },
  {
    id: 'skit',
    name: 'SKIT',
    displayName: 'Comedy Skits',
    icon: ICONS.VIDEO_LIBRARY,
    color: '#FF9800',
  },
  {
    id: 'drama',
    name: 'DRAMA',
    displayName: 'Drama',
    icon: ICONS.FILM,
    color: '#E91E63',
  },
  {
    id: 'documentary',
    name: 'DOCUMENTARY',
    displayName: 'Documentaries',
    icon: ICONS.INFO,
    color: '#4CAF50',
  },
];

const TABS = [
  { id: 'all', label: 'ALL' },
  { id: 'original', label: 'ORIGINAL' },
  { id: 'movies', label: 'MOVIES' },
  { id: 'series', label: 'SERIES' },
  { id: 'skit', label: 'SKITS' },
  { id: 'drama', label: 'DRAMA' },
];

export const CategoryDemoScreen: React.FC = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('original');

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <CustomText style={styles.title} fontSize={28} fontWeight="bold">
            Category Components
          </CustomText>
          <Icon name={ICONS.SETTINGS} size={24} color={colors.textSecondary} />
        </View>
        <CustomText style={styles.subtitle} fontSize={16} color={colors.textSecondary}>
          SPRED Brand-Aligned Design
        </CustomText>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <CustomText style={styles.sectionTitle} fontSize={20} fontWeight="600">
            Category Tabs
          </CustomText>
          <CustomText style={styles.sectionDescription} fontSize={14} color={colors.textMuted}>
            Horizontal scrolling navigation
          </CustomText>
        </View>
        <View style={styles.componentContainer}>
          <CategoryTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            tabs={TABS}
          />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <CustomText style={styles.sectionTitle} fontSize={20} fontWeight="600">
            Category Selector
          </CustomText>
          <CustomText style={styles.sectionDescription} fontSize={14} color={colors.textMuted}>
            Grid-based category selection
          </CustomText>
        </View>
        <View style={styles.componentContainer}>
          <CategorySelector
            categories={MOCK_CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <CustomText style={styles.sectionTitle} fontSize={20} fontWeight="600">
            Category Chips
          </CustomText>
          <CustomText style={styles.sectionDescription} fontSize={14} color={colors.textMuted}>
            Filter-style category selection
          </CustomText>
        </View>
        <View style={[styles.componentContainer, styles.chipsContainer]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {MOCK_CATEGORIES.map((category) => (
              <CategoryChip
                key={category.id}
                id={category.id}
                label={category.displayName}
                color={category.color}
                selected={selectedCategory === category.id}
                onPress={setSelectedCategory}
              />
            ))}
          </ScrollView>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <CustomText style={styles.sectionTitle} fontSize={20} fontWeight="600">
            Enhanced Category Screen
          </CustomText>
          <CustomText style={styles.sectionDescription} fontSize={14} color={colors.textMuted}>
            Redesigned category detail view
          </CustomText>
        </View>
        <View style={styles.componentContainer}>
          <CategorySelector
            categories={[MOCK_CATEGORIES[1]]} // Just movies for demo
            selectedCategory=""
            onSelectCategory={() => navigation.navigate('EnhancedCategoryScreen' as any, { categoryId: 'MOVIES' })}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#FFFFFF',
  },
  subtitle: {
    color: '#E0E0E0',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    padding: 20,
    paddingBottom: 10,
  },
  sectionTitle: {
    color: '#FFFFFF',
    marginBottom: 4,
  },
  sectionDescription: {
    marginBottom: 4,
  },
  componentContainer: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
  },
  chipsContainer: {
    padding: 12,
  },
});

export default CategoryDemoScreen;