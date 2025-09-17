/**
 * Category Components Demo
 *
 * A demo screen showcasing the new category components that follow SPRED brand design.
 * This screen demonstrates CategoryTabs, CategorySelector, and CategoryChip components.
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
import { CustomText } from './CustomText/CustomText';
import { CategoryTabs } from './CategoryTabs';
import { CategorySelector } from './CategorySelector';
import { CategoryChip } from './CategoryChip';
import { useTheme } from '../theme';

// Mock category data
const MOCK_CATEGORIES = [
  {
    id: 'original',
    name: 'ORIGINAL',
    displayName: 'Original Content',
    icon: 'star',
    color: '#F45303',
  },
  {
    id: 'movies',
    name: 'MOVIES',
    displayName: 'Movies',
    icon: 'play-circle-filled',
    color: '#2196F3',
  },
  {
    id: 'series',
    name: 'SERIES',
    displayName: 'TV Series',
    icon: 'live-tv',
    color: '#9C27B0',
  },
  {
    id: 'skit',
    name: 'SKIT',
    displayName: 'Comedy Skits',
    icon: 'video-library',
    color: '#FF9800',
  },
  {
    id: 'drama',
    name: 'DRAMA',
    displayName: 'Drama',
    icon: 'film',
    color: '#E91E63',
  },
  {
    id: 'documentary',
    name: 'DOCUMENTARY',
    displayName: 'Documentaries',
    icon: 'info',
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

export const CategoryComponentsDemo: React.FC = () => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('original');

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <CustomText style={styles.title} fontSize={28} fontWeight="bold">
          Category Components
        </CustomText>
        <CustomText style={styles.subtitle} fontSize={16} color={colors.textSecondary}>
          SPRED Brand-Aligned Design
        </CustomText>
      </View>

      <View style={styles.section}>
        <CustomText style={styles.sectionTitle} fontSize={20} fontWeight="600">
          Category Tabs
        </CustomText>
        <CustomText style={styles.sectionDescription} fontSize={14} color={colors.textMuted}>
          Horizontal scrolling tabs with brand colors
        </CustomText>
        <View style={styles.componentContainer}>
          <CategoryTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            tabs={TABS}
          />
        </View>
      </View>

      <View style={styles.section}>
        <CustomText style={styles.sectionTitle} fontSize={20} fontWeight="600">
          Category Selector
        </CustomText>
        <CustomText style={styles.sectionDescription} fontSize={14} color={colors.textMuted}>
          Grid-based category selection
        </CustomText>
        <View style={styles.componentContainer}>
          <CategorySelector
            categories={MOCK_CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </View>
      </View>

      <View style={styles.section}>
        <CustomText style={styles.sectionTitle} fontSize={20} fontWeight="600">
          Category Chips
        </CustomText>
        <CustomText style={styles.sectionDescription} fontSize={14} color={colors.textMuted}>
          Filter-style category chips
        </CustomText>
        <View style={[styles.componentContainer, styles.chipsContainer]}>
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
  },
  title: {
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    color: '#E0E0E0',
  },
  section: {
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    marginBottom: 8,
  },
  sectionDescription: {
    marginBottom: 16,
  },
  componentContainer: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#1a1a1a',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

export default CategoryComponentsDemo;