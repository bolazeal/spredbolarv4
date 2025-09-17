import { useState, useEffect } from 'react';
import figmaApi, { FigmaFile, FigmaComponent, FigmaComment } from '../services/figma/figmaApi';
import figmaConfig from '../config/figmaConfig';

interface UseFigmaReturn {
  file: FigmaFile | null;
  components: FigmaComponent[];
  comments: FigmaComment[];
  loading: boolean;
  error: string | null;
  refreshFile: () => Promise<void>;
  refreshComponents: () => Promise<void>;
  refreshComments: () => Promise<void>;
  postComment: (message: string, nodeId?: string) => Promise<void>;
  resolveComment: (commentId: string) => Promise<void>;
  isConfigured: boolean;
}

export const useFigma = (): UseFigmaReturn => {
  const [file, setFile] = useState<FigmaFile | null>(null);
  const [components, setComponents] = useState<FigmaComponent[]>([]);
  const [comments, setComments] = useState<FigmaComment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = (err: any) => {
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
    setError(errorMessage);
    setLoading(false);
  };

  const refreshFile = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await figmaApi.getFile();
      // Create a FigmaFile object from the response
      const figmaFile: FigmaFile = {
        id: response.data.id,
        name: response.data.name,
        thumbnailUrl: response.data.thumbnailUrl,
        lastModified: response.data.lastModified,
      };
      setFile(figmaFile);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  const refreshComponents = async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedComponents = await figmaApi.getComponents();
      setComponents(fetchedComponents);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  const refreshComments = async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedComments = await figmaApi.getComments();
      setComments(fetchedComments);
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  const postComment = async (message: string, nodeId?: string) => {
    setLoading(true);
    setError(null);
    try {
      await figmaApi.postComment(message, nodeId);
      // Refresh comments after posting
      await refreshComments();
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  const resolveComment = async (commentId: string) => {
    setLoading(true);
    setError(null);
    try {
      await figmaApi.resolveComment(commentId);
      // Refresh comments after resolving
      await refreshComments();
    } catch (err) {
      handleError(err);
    } finally {
      setLoading(false);
    }
  };

  // Load file on initial mount
  useEffect(() => {
    // Check if Figma API is properly configured
    if (!figmaApi.isConfigured()) {
      const configErrors = figmaApi.getValidationErrors();
      setError(`Figma API not configured properly: ${configErrors.join(', ')}`);
      return;
    }
    
    refreshFile();
    refreshComponents();
    refreshComments();
  }, []);

  return {
    file,
    components,
    comments,
    loading,
    error,
    refreshFile,
    refreshComponents,
    refreshComments,
    postComment,
    resolveComment,
    isConfigured: figmaApi.isConfigured(),
  };
};