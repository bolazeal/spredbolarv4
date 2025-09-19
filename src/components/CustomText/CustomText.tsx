import React from 'react';
import { Text, TextStyle } from 'react-native';
import Fonts from '../../theme/Fonts';
import DefaultVariables from '../../theme/Variables';

interface CustomTextProps {
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
  type?: string;
  marginLeft?: number;
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  fontSize?: number;
  fontWeight?: string;
  color?: string;
  lineHeight?: number;
  numberOfLines?: number;
}

const CustomText: React.FC<CustomTextProps> = React.memo(({
  children,
  style,
  type,
  marginLeft,
  marginTop,
  marginRight,
  marginBottom,
  fontSize,
  fontWeight,
  color,
  lineHeight,
  numberOfLines
}) => {
  const fontStyles = Fonts(DefaultVariables);
  const textStyles = [
    type ? fontStyles[type] : fontStyles.body1,
    {
      marginLeft: marginLeft || 0,
      marginRight: marginRight || 0,
      marginTop: marginTop || 0,
      marginBottom: marginBottom || 0,
      fontSize: fontSize,
      fontWeight: fontWeight,
      color: color,
      lineHeight: lineHeight,
    },
    style,
  ];

  return <Text style={textStyles} numberOfLines={numberOfLines}>{children}</Text>;
});

CustomText.displayName = 'CustomText';

export default CustomText;
export { CustomText };
