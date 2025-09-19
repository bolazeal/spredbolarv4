import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import CustomText from '../CustomText/CustomText';
import { Colors } from '../../theme';
import { useTheme } from '../../theme';

interface CustomButtonProps {
  title: string;
  image?: any;
  onPress: () => void;
  width?: string | number;
  height?: number;
  borderRadius?: number;
  backgroundColor?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  image,
  onPress,
  width,
  height,
  borderRadius,
  backgroundColor,
  disabled = false,
  accessibilityLabel
}) => {
  const { colors, spacing } = useTheme();
  const buttonStyle: ViewStyle = {
    width: width as number || '100%', // Fixed: cast to number
    height: height || 50,
    backgroundColor: backgroundColor || colors.primary500,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: borderRadius || 8,
    flexDirection: 'row',
    opacity: disabled ? 0.6 : 1,
  };

  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={disabled} 
      style={[styles.button, buttonStyle]}
      activeOpacity={0.8}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityRole="button"
    >
      {image && <Image source={image || require('../../../assets/icon.png')} style={styles.buttonImage} />}
      <CustomText type="buttonText" style={[styles.buttonText, { color: colors.onPrimary }]}>{title}</CustomText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    // backgroundColor is handled by buttonStyle now
  },
  buttonImage: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  buttonText: {
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default CustomButton;
