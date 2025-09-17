/**
 * Category Chip Component
 *
 * A brand-aligned chip component for category selection with SPRED design language.
 * Features rounded design, brand colors, and smooth interactions.
 *
 * @author SPRED Development Team
 * @version 1.0.0
 */

import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { CustomText } from '../CustomText/CustomText';
import { useTheme } from '../../theme';

interface CategoryChipProps {
  id: string;
  label: string;
  color?: string;
  selected?: boolean;
  onPress: (id: string) => void;
  style?: any;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  id,
  label,
  color = '#F45303',
  selected = false,
  onPress,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: selected ? `${color}20` : colors.surface,
          borderColor: selected ? color : colors.border,
        },
        style,
      ]}
      onPress={() => onPress(id)}
      activeOpacity={0.7}
    >
      <CustomText
        style={[
          styles.label,
          {
            color: selected ? color : colors.textSecondary,
            fontWeight: selected ? '700' : '500',
          },
        ]}
        fontSize={12}
      >
        {label}
      </CustomText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  label: {
    textAlign: 'center',
  },
});

export default CategoryChip;