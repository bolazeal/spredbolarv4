import React from 'react';
import { View, Text } from 'react-native';

// Production build - Figma design collaboration disabled
const FigmaDesignCollaboration: React.FC = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1a1a1a' }}>
      <Text style={{ color: 'white' }}>Feature not available in production</Text>
    </View>
  );
};

export default FigmaDesignCollaboration;