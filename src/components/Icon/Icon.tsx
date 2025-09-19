import React from 'react';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '../../theme/ThemeContext';
import { IconName } from '../../constants/icons';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: any;
}

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color,
  style
}) => {
  const { colors } = useTheme();
  
  // Validate that the icon name is valid
  // If name is undefined or not a string, show a warning and return a default icon
  if (!name || typeof name !== 'string') {
    // Only show warning in development to avoid spamming production
    if (__DEV__) {
      console.warn('Invalid icon name provided to Icon component:', name, 'Type:', typeof name);
    }
    // Return a default icon instead of null to prevent UI issues
    return (
      <MaterialIcon
        name="help-outline"
        size={size}
        color={color || colors.text}
        style={style}
      />
    );
  }
  
  return (
    <MaterialIcon
      name={name}
      size={size}
      color={color || colors.text}
      style={style}
    />
  );
};

export default Icon;
export { Icon };