export interface UploadFile {
  uri: string;
  type: string;
  name: string;
  size: number;
}

export interface UploadMetadata {
  title: string;
  description: string;
  tags: string[];
  category?: string;
  isPrivate?: boolean;
}

export interface UploadItem {
  id: string;
  file: UploadFile;
  metadata: UploadMetadata;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'failed';
  error?: string;
  uploadedAt?: string;
}

export interface UploadScreenState {
  uploads: UploadItem[];
  isUploading: boolean;
  selectedFiles: UploadFile[];
  currentUpload: UploadItem | null;
}

export interface MediaPickerProps {
  onFilesSelected: (files: UploadFile[]) => void;
  maxFiles?: number;
  allowedTypes?: string[];
}

export interface UploadProgressProps {
  upload: UploadItem;
  onCancel: (uploadId: string) => void;
  onRetry: (uploadId: string) => void;
}

export interface MetadataFormProps {
  metadata: UploadMetadata;
  onMetadataChange: (metadata: UploadMetadata) => void;
  onSubmit: () => void;
}

export interface MediaPreviewProps {
  file: UploadFile;
  onRemove: () => void;
}