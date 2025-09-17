import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';

type Props = {
  height?: number | string;
  width?: number | string;
  mode?: 'contain' | 'cover' | 'stretch' | 'repeat' | 'center';
};

const Brand = ({ height, width }: Props) => {
  const { colors } = useTheme();

  const viewStyle: ViewStyle = {
    height: height as number,
    width: width as number,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary500, // Fixed: use primary500 instead of primary
    borderRadius: 8
  };

  return (
    <View testID={'brand-img-wrapper'} style={viewStyle}>
      <CustomText 
        // Removed testID as it's not supported by CustomText
        style={{ 
          color: colors.background, 
          fontSize: 24, 
          fontWeight: 'bold' 
        }}
      >
        SPRED STAR
      </CustomText>
    </View>
  );
};

Brand.defaultProps = {
  height: 200,
  width: 200,
  mode: 'contain',
};

export default Brand;