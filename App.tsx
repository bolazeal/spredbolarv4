import React from 'react';
import { View } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import ApplicationNavigator from './src/navigators/Application';
import { AuthProvider } from './src/contexts/AuthContext';
import { ThemeProvider } from './src/theme';
import { FigmaProvider } from './src/contexts/FigmaContext';
import SpredPaperTheme from './src/theme/PaperTheme';
import './src/patches/gestureHandlerPatch';

const App = () => {
  return (
    <View style={{ flex: 1 }}>
      <ThemeProvider>
        <PaperProvider theme={SpredPaperTheme}>
          <AuthProvider>
            <FigmaProvider>
              <ApplicationNavigator />
            </FigmaProvider>
          </AuthProvider>
        </PaperProvider>
      </ThemeProvider>
    </View>
  );
};

export default App;