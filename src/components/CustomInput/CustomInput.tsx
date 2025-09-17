import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';
import { useTheme } from '../../theme';

interface CustomTextInputProps extends Omit<TextInputProps, 'style'> {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  error?: boolean;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  error = false,
  ...props
}) => {
  const { colors, spacing } = useTheme();
  return (
    <TextInput
      {...props}
      secureTextEntry={secureTextEntry}
      placeholder={placeholder}
      autoCapitalize='none'
      autoComplete='off'
      value={value}
      onChangeText={onChangeText}
      placeholderTextColor={colors.textMuted}
      style={[
        styles.input,
        {
          color: colors.text,
          backgroundColor: colors.surface,
          borderColor: error ? colors.error : colors.gray300,
          paddingHorizontal: spacing.md,
          marginBottom: spacing.md,
        }
      ]}
      accessibilityLabel={placeholder}
      accessibilityRole="text"
    />
  );
};

const styles = StyleSheet.create({
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 16,
  },
});

export default CustomTextInput;
