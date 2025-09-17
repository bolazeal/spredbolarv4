import { useEffect } from 'react';

let Orientation: any;
try {
  Orientation = require('react-native-orientation-locker');
} catch (error) {
  console.warn('Failed to import react-native-orientation-locker:', error);
  // Create a mock Orientation object to prevent crashes
  Orientation = {
    _isMock: true, // Mark as mock
    getOrientation: (callback: Function) => callback('PORTRAIT'),
    addOrientationListener: (listener: Function) => () => {},
    removeOrientationListener: (listener: Function) => {},
    lockToPortrait: () => {
      console.log('🔒 Mock: lockToPortrait called (no-op)');
    },
    lockToLandscape: () => {
      console.log('🔒 Mock: lockToLandscape called (no-op)');
    },
    unlockAllOrientations: () => {
      console.log('🔓 Mock: unlockAllOrientations called (no-op)');
    },
  };
}

/**
 * Orientation types for type safety
 */
export type DeviceOrientation = 'PORTRAIT' | 'LANDSCAPE' | 'PORTRAIT-UPSIDEDOWN' | 'UNKNOWN';

/**
 * Safe orientation listener type
 */
export type OrientationListener = (orientation: DeviceOrientation) => void;

/**
 * Checks if the Orientation native module is available
 */
export const isOrientationModuleAvailable = (): boolean => {
  // Return cached result if available
  if (moduleAvailabilityCache !== null) {
    return moduleAvailabilityCache;
  }

  try {
    // Check if we have a real Orientation module (not our mock)
    const isAvailable = !!(Orientation && typeof Orientation.getOrientation === 'function' && !Orientation._isMock);
    moduleAvailabilityCache = isAvailable;

    if (!isAvailable && __DEV__) {
      console.warn('📱 Orientation module not available, using mock fallback');
    }

    return isAvailable;
  } catch (error) {
    console.warn('Orientation module not available:', error);
    moduleAvailabilityCache = false;
    return false;
  }
};

/**
 * Checks if a specific Orientation method is available
 */
export const isOrientationMethodAvailable = (methodName: keyof typeof Orientation): boolean => {
  try {
    if (!Orientation) {
      console.warn(`Orientation module is null/undefined, cannot check method ${methodName}`);
      return false;
    }

    // Check if it's our mock object - methods are "available" but won't do anything
    if (Orientation._isMock) {
      console.log(`Using mock Orientation method ${methodName}`);
      return true;
    }

    const method = Orientation[methodName];
    if (!method) {
      console.warn(`Orientation method ${methodName} is null/undefined`);
      return false;
    }

    if (typeof method !== 'function') {
      console.warn(`Orientation method ${methodName} is not a function, got:`, typeof method);
      return false;
    }

    return true;
  } catch (error) {
    console.warn(`Error checking Orientation method ${methodName}:`, error);
    return false;
  }
};

/**
 * Safely gets the current device orientation
 */
export const safeGetOrientation = (callback: (orientation: DeviceOrientation) => void): void => {
  if (!isOrientationModuleAvailable()) {
    // Silently default to PORTRAIT - module availability is already cached and warned
    callback('PORTRAIT');
    return;
  }

  try {
    Orientation.getOrientation((orientation: string) => {
      try {
        // Validate the orientation value
        const validOrientations: DeviceOrientation[] = ['PORTRAIT', 'LANDSCAPE', 'PORTRAIT-UPSIDEDOWN', 'UNKNOWN'];
        const safeOrientation = validOrientations.includes(orientation as DeviceOrientation)
          ? (orientation as DeviceOrientation)
          : 'PORTRAIT';

        callback(safeOrientation);
      } catch (error) {
        console.error('Error processing orientation:', error);
        callback('PORTRAIT');
      }
    });
  } catch (error) {
    console.error('Error getting orientation:', error);
    callback('PORTRAIT');
  }
};

/**
 * Safely adds an orientation listener
 */
export const safeAddOrientationListener = (listener: OrientationListener): (() => void) | null => {
  if (!isOrientationModuleAvailable()) {
    // Silently return null without warning - the module availability is already cached and warned
    return null;
  }

  try {
    // If this is the first listener, set up the global listener
    if (listenerRefCount === 0) {
      const wrappedListener = (orientation: string) => {
        try {
          // Validate the orientation value
          const validOrientations: DeviceOrientation[] = ['PORTRAIT', 'LANDSCAPE', 'PORTRAIT-UPSIDEDOWN', 'UNKNOWN'];
          const safeOrientation = validOrientations.includes(orientation as DeviceOrientation)
            ? (orientation as DeviceOrientation)
            : 'PORTRAIT';

          // Call the global listener if it exists
          if (globalOrientationListener) {
            globalOrientationListener(safeOrientation);
          }
        } catch (error) {
          console.error('Error in orientation listener:', error);
        }
      };

      globalRemoveListener = Orientation.addOrientationListener(wrappedListener);
    }

    // Store the listener and increment ref count
    globalOrientationListener = listener;
    listenerRefCount++;

    // Return a function that will remove the listener when the ref count reaches 0
    return () => {
      listenerRefCount--;
      if (listenerRefCount === 0 && globalRemoveListener) {
        globalRemoveListener();
        globalOrientationListener = null;
        globalRemoveListener = null;
      }
    };
  } catch (error) {
    console.error('Error adding orientation listener:', error);
    return null;
  }
};

/**
 * Safely removes an orientation listener
 */
export const safeRemoveOrientationListener = (removeListener: (() => void) | null): void => {
  if (removeListener && typeof removeListener === 'function') {
    try {
      removeListener();
    } catch (error) {
      console.error('Error removing orientation listener:', error);
    }
  }
};

// Cache for orientation availability to avoid repeated warnings
let orientationAvailabilityCache: Record<string, boolean> = {};

// Cache for module availability to avoid repeated checks
let moduleAvailabilityCache: boolean | null = null;

// Global listener management to prevent multiple instances
let globalOrientationListener: OrientationListener | null = null;
let globalRemoveListener: (() => void) | null = null;
let listenerRefCount = 0;

/**
 * Safely locks the device orientation
 */
export const safeLockToPortrait = (): void => {
  // Check cache first to avoid repeated warnings
  if (orientationAvailabilityCache.lockToPortrait === false) {
    return; // Silently skip if we already know it's not available
  }

  if (!isOrientationMethodAvailable('lockToPortrait')) {
    orientationAvailabilityCache.lockToPortrait = false;
    // Only show warning once per session in development
    if (__DEV__ && !orientationAvailabilityCache.lockToPortraitWarned) {
      console.warn('⚠️ Orientation.lockToPortrait method not available, skipping orientation lock');
      orientationAvailabilityCache.lockToPortraitWarned = true;
    }
    return;
  }

  // Cache that it's available
  orientationAvailabilityCache.lockToPortrait = true;

  try {
    Orientation.lockToPortrait();
    if (!Orientation._isMock && __DEV__) {
      console.log('✅ Successfully locked to portrait');
    }
  } catch (error) {
    console.error('❌ Error locking to portrait:', error);
  }
};

/**
 * Safely locks the device to landscape
 */
export const safeLockToLandscape = (): void => {
  // Check cache first to avoid repeated warnings
  if (orientationAvailabilityCache.lockToLandscape === false) {
    return; // Silently skip if we already know it's not available
  }

  if (!isOrientationMethodAvailable('lockToLandscape')) {
    orientationAvailabilityCache.lockToLandscape = false;
    // Only show warning once per session in development
    if (__DEV__ && !orientationAvailabilityCache.lockToLandscapeWarned) {
      console.warn('⚠️ Orientation.lockToLandscape method not available, skipping orientation lock');
      orientationAvailabilityCache.lockToLandscapeWarned = true;
    }
    return;
  }

  // Cache that it's available
  orientationAvailabilityCache.lockToLandscape = true;

  try {
    Orientation.lockToLandscape();
  } catch (error) {
    console.error('Error locking to landscape:', error);
  }
};

/**
 * Safely unlocks the device orientation
 */
export const safeUnlockAllOrientations = (): void => {
  // Check cache first to avoid repeated warnings
  if (orientationAvailabilityCache.unlockAllOrientations === false) {
    return; // Silently skip if we already know it's not available
  }

  if (!isOrientationMethodAvailable('unlockAllOrientations')) {
    orientationAvailabilityCache.unlockAllOrientations = false;
    // Only show warning once per session in development
    if (__DEV__ && !orientationAvailabilityCache.unlockAllOrientationsWarned) {
      console.warn('⚠️ Orientation.unlockAllOrientations method not available, skipping orientation unlock');
      orientationAvailabilityCache.unlockAllOrientationsWarned = true;
    }
    return;
  }

  // Cache that it's available
  orientationAvailabilityCache.unlockAllOrientations = true;

  try {
    Orientation.unlockAllOrientations();
  } catch (error) {
    console.error('Error unlocking orientations:', error);
  }
};

/**
 * Hook for safe orientation handling
 */
export const useSafeOrientation = (callback: OrientationListener, dependencies: any[] = []) => {
  useEffect(() => {
    if (!isOrientationModuleAvailable()) {
      console.warn('Orientation module not available, orientation features disabled');
      return;
    }

    let removeListener: (() => void) | null = null;

    // Get initial orientation
    safeGetOrientation(callback);

    // Add listener for orientation changes
    removeListener = safeAddOrientationListener(callback);

    return () => {
      safeRemoveOrientationListener(removeListener);
    };
  }, dependencies);
};