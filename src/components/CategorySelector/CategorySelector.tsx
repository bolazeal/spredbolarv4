/**
 * Category Selector Component
 *
 * A brand-aligned component for selecting categories with SPRED design language.
 * Features responsive grid layout, brand colors, and smooth interactions.
 *
 * @author SPRED Development Team
 * @version 1.0.0
 */

import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon/Icon';
import { useTheme } from '../../theme';
import { ICONS } from '../../constants/icons';

interface Category {
  id: string;
  name: string;
  displayName: string;
  icon: string;
  color: string;
}

interface CategorySelectorProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  style?: any;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  style,
}) => {
  const { colors } = useTheme();
  const { width } = Dimensions.get('window');
  const ITEM_WIDTH = (width - 48) / 2;

  const dynamicStyles = StyleSheet.create({
    categoryItem: {
      width: ITEM_WIDTH,
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      marginBottom: 12,
    },
  });

  return (
    <View style={[styles.container, style]}>
      {categories.map((category) => {
        const isSelected = selectedCategory === category.id;
        
        return (
          <TouchableOpacity
            key={category.id}
            style={[
              dynamicStyles.categoryItem,
              {
                backgroundColor: isSelected ? `${category.color}20` : colors.surface,
                borderColor: isSelected ? category.color : colors.border,
              }
            ]}
            onPress={() => onSelectCategory(category.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: `${category.color}30` }]}>
              <Icon
                name={category.icon as any || 'category'}
                size={24}
                color={isSelected ? category.color : colors.textSecondary}
              />
            </View>
            <CustomText 
              style={[
                styles.categoryName,
                { 
                  color: isSelected ? category.color : colors.textSecondary,
                  fontWeight: isSelected ? '700' : '500'
                }
              ]}
              fontSize={14}
            >
              {category.displayName}
            </CustomText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryName: {
    flex: 1,
  },
});

export default CategorySelector;