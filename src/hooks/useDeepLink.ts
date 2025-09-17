import { useCallback } from 'react';
import DeepLinkService from '../services/DeepLinkService';
import { ShareableContent } from '../services/DeepLinkService';

interface UseDeepLinkReturn {
  shareContent: (content: ShareableContent) => Promise<boolean>;
  generateShareUrl: (content: ShareableContent) => string;
  generateCustomSchemeUrl: (content: ShareableContent) => string;
  testDeepLink: (type: string, id: string, params?: Record<string, any>) => Promise<void>;
  testCustomUrl: (url: string) => Promise<void>;
}

export const useDeepLink = (): UseDeepLinkReturn => {
  const deepLinkService = DeepLinkService.getInstance();

  const shareContent = useCallback(async (content: ShareableContent): Promise<boolean> => {
    return await deepLinkService.shareContent(content);
  }, []);

  const generateShareUrl = useCallback((content: ShareableContent): string => {
    return deepLinkService.generateShareUrl(content);
  }, []);

  const generateCustomSchemeUrl = useCallback((content: ShareableContent): string => {
    return deepLinkService.generateCustomSchemeUrl(content);
  }, []);

  const testDeepLink = useCallback(async (
    type: string,
    id: string,
    params?: Record<string, any>
  ): Promise<void> => {
    await deepLinkService.testDeepLink(type, id, params);
  }, []);

  const testCustomUrl = useCallback(async (url: string): Promise<void> => {
    await deepLinkService.testCustomUrl(url);
  }, []);

  return {
    shareContent,
    generateShareUrl,
    generateCustomSchemeUrl,
    testDeepLink,
    testCustomUrl,
  };
};

export default useDeepLink;