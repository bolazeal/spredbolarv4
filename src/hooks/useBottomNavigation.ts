import { useState } from 'react';

export const useBottomNavigation = (initialTab: string = 'home') => {
  const [activeTab, setActiveTab] = useState(initialTab);

  const handleTabPress = (tabId: string) => {
    setActiveTab(tabId);
    
    // Here you would typically handle navigation to different screens
    // For now, we'll just update the active tab state
    console.log(`Navigate to: ${tabId}`);
    
    // Example navigation logic (you would implement this based on your navigation setup):
    // switch (tabId) {
    //   case 'home':
    //     navigation.navigate('Homepage');
    //     break;
    //   case 'new-release':
    //     navigation.navigate('NewRelease');
    //     break;
    //   case 'downloads':
    //     navigation.navigate('Downloads');
    //     break;
    //   case 'spred-vault':
    //     navigation.navigate('SpredVault');
    //     break;
    // }
  };

  return {
    activeTab,
    handleTabPress,
  };
};