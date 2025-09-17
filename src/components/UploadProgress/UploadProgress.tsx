import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';
import { UploadProgressProps } from '../../types';

export const UploadProgress: React.FC<UploadProgressProps> = ({
  upload,
  onCancel,
  onRetry,
}) => {
  const { colors } = useTheme();

  const getStatusColor = () => {
    switch (upload.status) {
      case 'completed':
        return colors.success;
      case 'failed':
        return colors.error;
      case 'uploading':
        return colors.primary500;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusIcon = () => {
    switch (upload.status) {
      case 'completed':
        return ICONS.CHECK;
      case 'failed':
        return ICONS.ALERT_CIRCLE;
      case 'uploading':
        return ICONS.REFRESH;
      default:
        return ICONS.CLOCK;
    }
  };

  const getStatusText = () => {
    switch (upload.status) {
      case 'completed':
        return 'Upload complete';
      case 'failed':
        return upload.error || 'Upload failed';
      case 'uploading':
        return `Uploading... ${upload.progress}%`;
      default:
        return 'Waiting to upload';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundLight }]}>
      <View style={styles.header}>
        <View style={styles.fileInfo}>
          <Icon
            name={upload.file.type.startsWith('video/') ? ICONS.VIDEO : ICONS.IMAGE}
            size={20}
            color={colors.textSecondary}
          />
          <View style={styles.fileDetails}>
            <CustomText
              style={[styles.fileName, { color: colors.text }]}
              fontSize={14}
              fontWeight="500"
              numberOfLines={1}
            >
              {upload.file.name}
            </CustomText>
            <CustomText
              style={[styles.fileSize, { color: colors.textSecondary }]}
              fontSize={12}
            >
              {formatFileSize(upload.file.size)}
            </CustomText>
          </View>
        </View>

        <View style={styles.actions}>
          {upload.status === 'failed' && (
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.primary500 }]}
              onPress={() => onRetry(upload.id)}
            >
              <Icon name={ICONS.REFRESH} size={16} color={colors.white} />
            </TouchableOpacity>
          )}
          
          {(upload.status === 'pending' || upload.status === 'uploading') && (
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.error }]}
              onPress={() => onCancel(upload.id)}
            >
              <Icon name={ICONS.X} size={16} color={colors.white} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Progress bar */}
      {upload.status === 'uploading' && (
        <View style={[styles.progressContainer, { backgroundColor: colors.background }]}>
          <View
            style={[
              styles.progressBar,
              {
                backgroundColor: colors.primary500,
                width: `${upload.progress}%`,
              },
            ]}
          />
        </View>
      )}

      {/* Status */}
      <View style={styles.statusContainer}>
        <Icon
          name={getStatusIcon()}
          size={16}
          color={getStatusColor()}
        />
        <CustomText
          style={[styles.statusText, { color: getStatusColor() }]}
          fontSize={12}
        >
          {getStatusText()}
        </CustomText>
      </View>

      {/* Upload metadata preview */}
      {upload.metadata.title && (
        <View style={styles.metadataContainer}>
          <CustomText
            style={[styles.metadataTitle, { color: colors.text }]}
            fontSize={12}
            fontWeight="500"
            numberOfLines={1}
          >
            Title: {upload.metadata.title}
          </CustomText>
          {upload.metadata.description && (
            <CustomText
              style={[styles.metadataDescription, { color: colors.textSecondary }]}
              fontSize={11}
              numberOfLines={2}
            >
              {upload.metadata.description}
            </CustomText>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  fileInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileDetails: {
    flex: 1,
    marginLeft: 8,
  },
  fileName: {
    marginBottom: 2,
  },
  fileSize: {
    lineHeight: 14,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    height: 4,
    borderRadius: 2,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusText: {
    marginLeft: 6,
    flex: 1,
  },
  metadataContainer: {
    marginTop: 4,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  metadataTitle: {
    marginBottom: 2,
  },
  metadataDescription: {
    lineHeight: 14,
  },
});