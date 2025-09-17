import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { AuthProvider } from './contexts/AuthContext';
import { OfflineProvider } from './contexts/OfflineContext';
import { ThemeProvider } from './theme';
import SpredPaperTheme from './theme/PaperTheme';
import ApplicationNavigator from './navigators/Application';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

const App = () => {
  return (
    <ErrorBoundary>
      <View style={{ flex: 1 }}>
        <SafeAreaProvider>
          <PaperProvider theme={SpredPaperTheme}>
            <ThemeProvider>
              <OfflineProvider>
                <AuthProvider>
                  <ApplicationNavigator />
                </AuthProvider>
              </OfflineProvider>
            </ThemeProvider>
          </PaperProvider>
        </SafeAreaProvider>
      </View>
    </ErrorBoundary>
  );
};

export default App;