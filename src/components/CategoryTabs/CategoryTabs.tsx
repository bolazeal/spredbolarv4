import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import { useTheme } from '../../theme';

interface Tab {
  id: string;
  label: string;
  contentType?: string;
}

interface CategoryTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  tabs: Tab[];
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeTab,
  onTabChange,
  tabs,
}) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, {
      backgroundColor: '#1a1a1a',
      zIndex: 100,
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      height: 60,
    }]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tab}
              onPress={() => onTabChange(tab.id)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.tabContent,
                  {
                    borderBottomColor: isActive ? '#FF6B35' : 'transparent',
                    backgroundColor: isActive ? 'rgba(255, 107, 53, 0.15)' : 'transparent'
                  }
                ]}
              >
                <Text
                  style={[
                    styles.tabText,
                    {
                      color: isActive ? '#FF6B35' : '#ccc',
                      fontWeight: isActive ? '700' : '500'
                    }
                  ]}
                >
                  {tab.label}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: '#1a1a1a',
  },
  scrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  tab: {
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  tabText: {
    fontSize: 14,
    textAlign: 'center',
  },
});

export { CategoryTabs };
export default CategoryTabs;