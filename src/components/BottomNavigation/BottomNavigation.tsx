import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

const BottomNavigation = () => {
  const navigation = useNavigation();

  const navItems = [
    { name: 'Homepage', icon: ICONS.HOME, label: 'HOME' },
    { name: 'Shorts', icon: ICONS.PLAY, label: 'SHORTS' },
    { name: 'Upload', icon: ICONS.PLUS, label: 'UPLOAD' },
    { name: 'Download', icon: ICONS.VIDEO_LIBRARY, label: 'LIBRARY' },
    { name: 'Account', icon: ICONS.USER, label: 'ME' },
  ];

  const handleNavigation = (screenName: string) => {
    try {
      // Map screen names to navigation targets
      const screenMap: Record<string, any> = {
        'Homepage': 'Homepage',
        'Shorts': 'Shorts',
        'Upload': 'Upload',
        'Download': 'Download',
        'Account': 'Account',
      };
      
      const targetScreen = screenMap[screenName];
      if (targetScreen) {
        navigation.navigate(targetScreen as never);
      }
    } catch (error) {
      console.log('Navigation error:', error);
    }
  };

  return (
    <View style={styles.container}>
      {navItems.map((item) => {
        return (
          <TouchableOpacity
            key={item.name}
            style={styles.navItem}
            onPress={() => handleNavigation(item.name)}
          >
            <Icon
              name={item.icon || 'home'}
              size={24}
              color='#F45303'
            />
            <Text style={[styles.navText, { color: '#F45303' }]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#2a2a2a',
    paddingVertical: 8,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#444',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navText: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
});

export default BottomNavigation;