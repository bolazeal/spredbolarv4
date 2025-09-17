import { useState } from 'react';

export const useNetworkStatus = () => {
  const [isConnected] = useState<boolean>(true);
  const [connectionType] = useState<string>('wifi');

  return { isConnected, connectionType };
};