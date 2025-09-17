import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { DesignSystemProvider } from '../../theme/design-system/context/DesignSystemContext';
import {
  DesignText,
  DesignButton,
  DesignCard,
} from '../../theme/design-system/components';
import { spacing, color } from '../../theme/design-system/utils';
import NavigationService from '../../services/NavigationService';
import DesignSystemDemoScreen from './DesignSystemDemoScreen';
import LoginFormExample from './LoginFormExample';
import ProfileExample from './ProfileExample';
import VideoPlayerExample from './VideoPlayerExample';
import WalletExample from './WalletExample';
import InteractiveShowcase from './InteractiveShowcase';

type DemoScreen = 'components' | 'login' | 'profile' | 'video' | 'wallet' | 'interactive';

const DesignSystemDemoNavigation: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<DemoScreen>('components');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'components':
        return <DesignSystemDemoScreen />;
      case 'login':
        return <LoginFormExample />;
      case 'profile':
        return <ProfileExample />;
      case 'video':
        return <VideoPlayerExample />;
      case 'wallet':
        return <WalletExample />;
      case 'interactive':
        return <InteractiveShowcase />;
      default:
        return <DesignSystemDemoScreen />;
    }
  };

  const getButtonVariant = (screen: DemoScreen) => {
    return currentScreen === screen ? 'primary' : 'outline';
  };

  return (
    <DesignSystemProvider>
      <View style={styles.container}>
        {/* Navigation Header */}
        <DesignCard style={styles.navCard}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              onPress={() => NavigationService.goBack()}
              style={styles.backButton}
            >
              <DesignText variant="title">← Back</DesignText>
            </TouchableOpacity>
            <View style={styles.headerText}>
              <DesignText variant="heading-2" style={styles.navTitle}>
                Design System Demos
              </DesignText>
              <DesignText variant="body" style={styles.navSubtitle}>
                Choose a demo to explore the design system
              </DesignText>
            </View>
          </View>

          <View style={styles.navButtons}>
            <DesignButton
              variant={getButtonVariant('components')}
              onPress={() => setCurrentScreen('components')}
              style={styles.navButton}
            >
              Components
            </DesignButton>
            <DesignButton
              variant={getButtonVariant('login')}
              onPress={() => setCurrentScreen('login')}
              style={styles.navButton}
            >
              Login
            </DesignButton>
            <DesignButton
              variant={getButtonVariant('profile')}
              onPress={() => setCurrentScreen('profile')}
              style={styles.navButton}
            >
              Profile
            </DesignButton>
            <DesignButton
              variant={getButtonVariant('video')}
              onPress={() => setCurrentScreen('video')}
              style={styles.navButton}
            >
              Video Player
            </DesignButton>
            <DesignButton
              variant={getButtonVariant('wallet')}
              onPress={() => setCurrentScreen('wallet')}
              style={styles.navButton}
            >
              Wallet
            </DesignButton>
            <DesignButton
              variant={getButtonVariant('interactive')}
              onPress={() => setCurrentScreen('interactive')}
              style={styles.navButton}
            >
              Interactive
            </DesignButton>
          </View>
        </DesignCard>

        {/* Current Screen */}
        <View style={styles.screenContainer}>
          {renderScreen()}
        </View>
      </View>
    </DesignSystemProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background.primary,
  },
  navCard: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.get('lg'),
  },
  backButton: {
    padding: spacing.get('sm'),
    marginRight: spacing.get('md'),
  },
  headerText: {
    flex: 1,
  },
  navTitle: {
    marginBottom: spacing.get('sm'),
    textAlign: 'center',
  },
  navSubtitle: {
    textAlign: 'center',
    color: color.text.secondary,
    marginBottom: spacing.get('lg'),
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.get('sm'),
  },
  navButton: {
    minWidth: 100,
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },
});

export default DesignSystemDemoNavigation;