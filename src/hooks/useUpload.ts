import { useState, useCallback } from 'react';
import { UploadScreenState, UploadFile, UploadMetadata, UploadItem } from '../types';

export const useUpload = () => {
  const [state, setState] = useState<UploadScreenState>({
    uploads: [],
    isUploading: false,
    selectedFiles: [],
    currentUpload: null,
  });

  const selectFiles = useCallback((files: UploadFile[]) => {
    setState(prev => ({
      ...prev,
      selectedFiles: files,
    }));
  }, []);

  const removeSelectedFile = useCallback((fileUri: string) => {
    setState(prev => ({
      ...prev,
      selectedFiles: prev.selectedFiles.filter(file => file.uri !== fileUri),
    }));
  }, []);

  const clearSelectedFiles = useCallback(() => {
    setState(prev => ({
      ...prev,
      selectedFiles: [],
    }));
  }, []);

  const startUpload = useCallback(async (metadata: UploadMetadata) => {
    if (state.selectedFiles.length === 0) return;

    const newUploads: UploadItem[] = state.selectedFiles.map(file => ({
      id: `upload_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      file,
      metadata,
      progress: 0,
      status: 'pending' as const,
    }));

    setState(prev => ({
      ...prev,
      uploads: [...prev.uploads, ...newUploads],
      isUploading: true,
      selectedFiles: [],
    }));

    // Process uploads one by one
    for (const upload of newUploads) {
      await processUpload(upload.id);
    }

    setState(prev => ({
      ...prev,
      isUploading: false,
      currentUpload: null,
    }));
  }, [state.selectedFiles]);

  const processUpload = useCallback(async (uploadId: string) => {
    // Set upload as current and start uploading
    setState(prev => ({
      ...prev,
      currentUpload: prev.uploads.find(u => u.id === uploadId) || null,
      uploads: prev.uploads.map(upload =>
        upload.id === uploadId
          ? { ...upload, status: 'uploading' as const }
          : upload
      ),
    }));

    try {
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        
        setState(prev => ({
          ...prev,
          uploads: prev.uploads.map(upload =>
            upload.id === uploadId
              ? { ...upload, progress }
              : upload
          ),
        }));
      }

      // Simulate random upload failure (20% chance)
      const shouldFail = Math.random() < 0.2;
      
      if (shouldFail) {
        setState(prev => ({
          ...prev,
          uploads: prev.uploads.map(upload =>
            upload.id === uploadId
              ? {
                  ...upload,
                  status: 'failed' as const,
                  error: 'Network error occurred during upload',
                }
              : upload
          ),
        }));
      } else {
        setState(prev => ({
          ...prev,
          uploads: prev.uploads.map(upload =>
            upload.id === uploadId
              ? {
                  ...upload,
                  status: 'completed' as const,
                  uploadedAt: new Date().toISOString(),
                }
              : upload
          ),
        }));
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        uploads: prev.uploads.map(upload =>
          upload.id === uploadId
            ? {
                ...upload,
                status: 'failed' as const,
                error: 'Upload failed unexpectedly',
              }
            : upload
        ),
      }));
    }
  }, []);

  const cancelUpload = useCallback((uploadId: string) => {
    setState(prev => ({
      ...prev,
      uploads: prev.uploads.filter(upload => upload.id !== uploadId),
      currentUpload: prev.currentUpload?.id === uploadId ? null : prev.currentUpload,
    }));
  }, []);

  const retryUpload = useCallback(async (uploadId: string) => {
    setState(prev => ({
      ...prev,
      uploads: prev.uploads.map(upload =>
        upload.id === uploadId
          ? { ...upload, status: 'pending' as const, error: undefined, progress: 0 }
          : upload
      ),
    }));

    await processUpload(uploadId);
  }, [processUpload]);

  const removeUpload = useCallback((uploadId: string) => {
    setState(prev => ({
      ...prev,
      uploads: prev.uploads.filter(upload => upload.id !== uploadId),
    }));
  }, []);

  const clearCompletedUploads = useCallback(() => {
    setState(prev => ({
      ...prev,
      uploads: prev.uploads.filter(upload => upload.status !== 'completed'),
    }));
  }, []);

  const clearAllUploads = useCallback(() => {
    setState(prev => ({
      ...prev,
      uploads: [],
      currentUpload: null,
    }));
  }, []);

  const getUploadStats = useCallback(() => {
    const { uploads } = state;
    return {
      total: uploads.length,
      pending: uploads.filter(u => u.status === 'pending').length,
      uploading: uploads.filter(u => u.status === 'uploading').length,
      completed: uploads.filter(u => u.status === 'completed').length,
      failed: uploads.filter(u => u.status === 'failed').length,
    };
  }, [state.uploads]);

  return {
    ...state,
    selectFiles,
    removeSelectedFile,
    clearSelectedFiles,
    startUpload,
    cancelUpload,
    retryUpload,
    removeUpload,
    clearCompletedUploads,
    clearAllUploads,
    getUploadStats,
  };
};