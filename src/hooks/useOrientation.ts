import { useEffect } from 'react';
import Orientation, { OrientationType } from 'react-native-orientation-locker';

export const useOrientation = () => {
  // Lock to portrait by default
  useEffect(() => {
    try {
      Orientation.lockToPortrait();
    } catch (error) {
      console.warn('Failed to lock orientation to portrait:', error);
    }

    return () => {
      try {
        Orientation.unlockAllOrientations();
      } catch (error) {
        console.warn('Failed to unlock orientations:', error);
      }
    };
  }, []);

  const lockToPortrait = () => {
    try {
      Orientation.lockToPortrait();
    } catch (error) {
      console.warn('Failed to lock orientation to portrait:', error);
    }
  };

  const lockToLandscape = () => {
    try {
      Orientation.lockToLandscape();
    } catch (error) {
      console.warn('Failed to lock orientation to landscape:', error);
    }
  };

  const unlockAllOrientations = () => {
    try {
      Orientation.unlockAllOrientations();
    } catch (error) {
      console.warn('Failed to unlock orientations:', error);
    }
  };

  const getOrientation = (): Promise<OrientationType> => {
    return new Promise((resolve) => {
      try {
        Orientation.getOrientation((orientation) => {
          resolve(orientation);
        });
      } catch (error) {
        console.warn('Failed to get orientation:', error);
        // Default to portrait if there's an error
        resolve('PORTRAIT');
      }
    });
  };

  return {
    lockToPortrait,
    lockToLandscape,
    unlockAllOrientations,
    getOrientation,
  };
};

export default useOrientation;