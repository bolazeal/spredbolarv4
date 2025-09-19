import React from 'react';
import {
  View,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Fonts, DefaultVariables } from '../../theme';
import CustomText from '../CustomText/CustomText';

interface HeaderProps {
  userInfo?: {
    firstName?: string;
    profileImage?: string;
  };
  onSearchPress?: () => void;
  onProfilePress?: () => void;
  searchValue?: string;
  onSearchChange?: (text: string) => void;
}

const Header: React.FC<HeaderProps> = ({
  userInfo,
  onSearchPress,
  onProfilePress,
  searchValue = '',
  onSearchChange,
}) => {
  const insets = useSafeAreaInsets();
  const fontStyles = Fonts(DefaultVariables);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={DefaultVariables.Colors.background}
        translucent={false}
      />
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.content}>
          {/* Spred Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../../assets/spred-logo-small.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <CustomText style={[fontStyles.h3, styles.logoText]}>
              SPRED
            </CustomText>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <TouchableOpacity
              style={styles.searchBar}
              onPress={onSearchPress}
              activeOpacity={0.7}
            >
              <CustomText style={styles.searchIconText}>🔍</CustomText>
              <TextInput
                style={[fontStyles.body2, styles.searchInput]}
                placeholder="Search movies, series..."
                placeholderTextColor={DefaultVariables.Colors.textMuted}
                value={searchValue}
                onChangeText={onSearchChange}
                editable={false}
              />
            </TouchableOpacity>
          </View>

          {/* Profile Avatar */}
          <TouchableOpacity
            style={styles.profileContainer}
            onPress={onProfilePress}
            activeOpacity={0.8}
          >
            {userInfo?.profileImage ? (
              <Image
                source={{
                uri: userInfo.profileImage || 'https://via.placeholder.com/300x200/cccccc/969696?text=No+Image'
              }}
                style={styles.profileImage}
              />
            ) : (
              <View style={styles.profilePlaceholder}>
                <CustomText style={styles.profileInitial}>
                  {userInfo?.firstName?.charAt(0)?.toUpperCase() || 'U'}
                </CustomText>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: DefaultVariables.Colors.background,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0,
  },
  logo: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  logoText: {
    color: DefaultVariables.Colors.primary500, // Fixed: use primary500 instead of primary
    fontSize: 18,
    fontWeight: 'bold',
  },
  searchContainer: {
    flex: 1,
    marginHorizontal: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DefaultVariables.Colors.backgroundLight,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    height: 36,
  },
  searchIconText: {
    fontSize: 16,
    marginRight: 8,
    color: DefaultVariables.Colors.textMuted,
  },
  searchInput: {
    flex: 1,
    color: DefaultVariables.Colors.text,
    fontSize: 14,
    padding: 0,
  },
  profileContainer: {
    width: 36,
    height: 36,
  },
  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: DefaultVariables.Colors.primary500, // Fixed: use primary500 instead of primary
  },
  profilePlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: DefaultVariables.Colors.primary500, // Fixed: use primary500 instead of primary
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    color: DefaultVariables.Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Header;