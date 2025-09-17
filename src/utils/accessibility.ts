import { AccessibilityInfo } from 'react-native';

export const AccessibilityUtils = {
  /**
   * Announces a message to screen readers
   */
  announce: (message: string) => {
    AccessibilityInfo.announceForAccessibility(message);
  },

  /**
   * Checks if screen reader is enabled
   */
  isScreenReaderEnabled: async (): Promise<boolean> => {
    try {
      return await AccessibilityInfo.isScreenReaderEnabled();
    } catch {
      return false;
    }
  },

  /**
   * Generates accessible label for content items
   */
  getContentItemLabel: (title: string, progress?: number, duration?: string) => {
    let label = title;
    
    if (progress && progress > 0) {
      label += `, ${Math.round(progress)}% watched`;
    }
    
    if (duration) {
      label += `, ${duration} duration`;
    }
    
    return label;
  },

  /**
   * Generates accessible hint for buttons
   */
  getButtonHint: (action: string) => {
    return `Double tap to ${action.toLowerCase()}`;
  },

  /**
   * Common accessibility roles
   */
  roles: {
    BUTTON: 'button' as const,
    IMAGE: 'image' as const,
    TEXT: 'text' as const,
    HEADER: 'header' as const,
    LINK: 'link' as const,
    SEARCH: 'search' as const,
  },

  /**
   * Common accessibility traits
   */
  traits: {
    BUTTON: 'button' as const,
    HEADER: 'header' as const,
    IMAGE: 'image' as const,
    SELECTED: 'selected' as const,
    PLAYS_SOUND: 'playsSound' as const,
    STARTS_MEDIA: 'startsMediaSession' as const,
  },

  /**
   * Generates accessible label for rating
   */
  getRatingLabel: (rating: number, maxRating: number = 5) => {
    return `Rated ${rating} out of ${maxRating} stars`;
  },

  /**
   * Generates accessible label for progress
   */
  getProgressLabel: (current: number, total: number, type: string = 'items') => {
    return `Showing ${current} of ${total} ${type}`;
  },

  /**
   * Generates accessible label for time duration
   */
  getDurationLabel: (duration: string) => {
    return `Duration: ${duration}`;
  },

  /**
   * Focus management utilities
   */
  setAccessibilityFocus: (ref: any) => {
    if (ref && ref.current) {
      AccessibilityInfo.setAccessibilityFocus(ref.current);
    }
  },

  /**
   * Announces dynamic content changes
   */
  announceContentChange: (message: string, delay: number = 100) => {
    setTimeout(() => {
      AccessibilityUtils.announce(message);
    }, delay);
  }
};

export default AccessibilityUtils;