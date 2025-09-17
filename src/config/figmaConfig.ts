/**
 * Figma Configuration
 *
 * DEPRECATED: This file is deprecated in favor of the centralized environment service.
 * Use environmentService.figmaConfig instead.
 *
 * This file is kept for backward compatibility but will be removed in future versions.
 */

import environmentService from './environment';

// Re-export figma configuration from environment service
export const figmaConfig = {
  get token() {
    return environmentService.figmaConfig.token;
  },
  
  get fileId() {
    return environmentService.figmaConfig.fileId;
  },
  
  baseUrl: 'https://api.figma.com/v1',
  
  // Validate that required config is present
  isValid: (): boolean => {
    return environmentService.figmaConfig.isConfigured;
  },
  
  // Get validation errors
  getValidationErrors: (): string[] => {
    const errors: string[] = [];
    if (!environmentService.figmaConfig.token) {
      errors.push('FIGMA_TOKEN is missing. Please add it to your .env file.');
    }
    if (!environmentService.figmaConfig.fileId) {
      errors.push('FIGMA_FILE_ID is missing. Please add it to your .env file.');
    }
    return errors;
  }
};

export default figmaConfig;