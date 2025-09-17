import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Icon } from '../../../components/Icon/Icon';
import { ICONS } from '../../../constants/icons';
import { COLORS, SPACING } from '../PlayVideos.constants';
import { ActionButtonProps } from '../PlayVideos.types';

export const ActionButton: React.FC<ActionButtonProps> = ({
  icon,
  text,
  onPress,
  isAdded = false,
  accessibilityLabel,
}) => {
  // Check if the icon is a valid ICONS constant value
  const isIconFromConstants = Object.values(ICONS).includes(icon as any);
  // Check if the icon is a text character (like "+", "✓", etc.)
  const isTextIcon = icon.length <= 2 && !isIconFromConstants;

  return (
    <Pressable
      style={({pressed}) => [
        {
          flex: 1,
          backgroundColor: isAdded ? COLORS.successBackground : COLORS.surface,
          borderRadius: 6,
          paddingVertical: 4,
          paddingHorizontal: 4,
          alignItems: 'center',
          borderWidth: 1,
          borderColor: isAdded ? COLORS.success : COLORS.border,
        },
        pressed && {
          backgroundColor: COLORS.border,
          transform: [{ scale: 0.98 }],
        },
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
      }}>
        {isTextIcon ? (
          <Text style={{
            color: isAdded ? COLORS.success : COLORS.primary,
            fontSize: 12,
            fontWeight: '800',
          }}>
            {icon}
          </Text>
        ) : (
          <Icon name={icon as any} size={12} color={isAdded ? COLORS.success : COLORS.primary} />
        )}
        <Text style={{
          color: COLORS.text,
          fontSize: 9,
          fontWeight: 'bold',
          letterSpacing: 0.1,
          textTransform: 'uppercase',
          textAlign: 'center',
        }}
        numberOfLines={1}>
          {text}
        </Text>
      </View>
    </Pressable>
  );
};