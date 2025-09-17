import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { DesignSystemProvider } from '../../theme/design-system/context/DesignSystemContext';
import {
  DesignText,
  DesignButton,
  DesignCard,
  DesignBadge,
  DesignProgress,
} from '../../theme/design-system/components';
import { spacing, color } from '../../theme/design-system/utils';

const VideoPlayerExample: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(180); // 3 minutes
  const [volume, setVolume] = useState(80);
  const [quality, setQuality] = useState('HD');

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <DesignSystemProvider>
      <ScrollView style={styles.container}>
        {/* Video Player Card */}
        <DesignCard style={styles.videoCard}>
          <View style={styles.videoContainer}>
            <View style={styles.videoPlaceholder}>
              <DesignText variant="heading-2" style={styles.playIcon}>
                {isPlaying ? '⏸️' : '▶️'}
              </DesignText>
              <DesignText variant="body">Video Player</DesignText>
            </View>
          </View>

          {/* Video Controls */}
          <View style={styles.controlsContainer}>
            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <DesignText variant="caption" style={styles.timeText}>
                {formatTime(currentTime)}
              </DesignText>
              <View style={styles.progressBar}>
                <DesignProgress
                  value={(currentTime / duration) * 100}
                  color={color.primary}
                  style={styles.progressBarFill}
                />
              </View>
              <DesignText variant="caption" style={styles.timeText}>
                {formatTime(duration)}
              </DesignText>
            </View>

            {/* Control Buttons */}
            <View style={styles.controlButtons}>
              <DesignButton variant="ghost" size="sm">
                ⏪
              </DesignButton>
              <DesignButton
                variant="primary"
                size="lg"
                onPress={handlePlayPause}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </DesignButton>
              <DesignButton variant="ghost" size="sm">
                ⏩
              </DesignButton>
            </View>

            {/* Volume Control */}
            <View style={styles.volumeContainer}>
              <DesignText variant="caption">🔊</DesignText>
              <View style={styles.volumeBar}>
                <DesignProgress
                  value={volume}
                  size="sm"
                  color={color.secondary}
                  style={styles.volumeBarFill}
                />
              </View>
              <DesignText variant="caption">{volume}%</DesignText>
            </View>

            {/* Quality Selector */}
            <View style={styles.qualityContainer}>
              <DesignText variant="body">Quality:</DesignText>
              <View style={styles.qualityButtons}>
                {['SD', 'HD', 'Full HD'].map((q) => (
                  <DesignButton
                    key={q}
                    variant={quality === q ? 'primary' : 'outline'}
                    size="sm"
                    onPress={() => setQuality(q)}
                    style={styles.qualityButton}
                  >
                    {q}
                  </DesignButton>
                ))}
              </View>
            </View>
          </View>
        </DesignCard>

        {/* Video Info */}
        <DesignCard style={styles.infoCard}>
          <DesignText variant="heading-3">Amazing Content Title</DesignText>
          <DesignText variant="body" style={styles.description}>
            This is an example of a video description that provides context about the content being played. It showcases the design system's typography and layout capabilities.
          </DesignText>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <DesignText variant="caption">👁️ 1.2K views</DesignText>
            </View>
            <View style={styles.statItem}>
              <DesignText variant="caption">❤️ 89 likes</DesignText>
            </View>
            <View style={styles.statItem}>
              <DesignText variant="caption">💬 23 comments</DesignText>
            </View>
          </View>

          <View style={styles.tagsContainer}>
            <DesignBadge variant="primary" size="sm">Gaming</DesignBadge>
            <DesignBadge variant="secondary" size="sm">Tutorial</DesignBadge>
            <DesignBadge variant="outline" size="sm">Spred</DesignBadge>
          </View>
        </DesignCard>

        {/* Action Buttons */}
        <DesignCard style={styles.actionsCard}>
          <View style={styles.actionRow}>
            <DesignButton variant="outline" style={styles.actionButton}>
              👍 Like
            </DesignButton>
            <DesignButton variant="outline" style={styles.actionButton}>
              💬 Comment
            </DesignButton>
            <DesignButton variant="outline" style={styles.actionButton}>
              📤 Share
            </DesignButton>
            <DesignButton variant="outline" style={styles.actionButton}>
              💾 Save
            </DesignButton>
          </View>

          <DesignButton
            variant="secondary"
            style={styles.downloadButton}
            onPress={() => Alert.alert('Download', 'Download started!')}
          >
            ⬇️ Download Video
          </DesignButton>
        </DesignCard>

        {/* Related Videos */}
        <DesignCard style={styles.relatedCard}>
          <DesignText variant="heading-3">Related Videos</DesignText>
          <View style={styles.relatedVideos}>
            {[1, 2, 3].map((item) => (
              <View key={item} style={styles.relatedItem}>
                <View style={styles.relatedThumbnail} />
                <View style={styles.relatedInfo}>
                  <DesignText variant="body" style={styles.relatedTitle}>
                    Related Video {item}
                  </DesignText>
                  <DesignText variant="caption" style={styles.relatedMeta}>
                    {item * 5} min views • {item} day{item > 1 ? 's' : ''} ago
                  </DesignText>
                </View>
              </View>
            ))}
          </View>
        </DesignCard>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </DesignSystemProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background.primary,
  },
  videoCard: {
    margin: spacing.get('lg'),
    padding: 0,
    overflow: 'hidden',
  },
  videoContainer: {
    aspectRatio: 16 / 9,
    backgroundColor: color.background.secondary,
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 48,
    marginBottom: spacing.get('sm'),
  },
  controlsContainer: {
    padding: spacing.get('lg'),
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.get('lg'),
  },
  timeText: {
    minWidth: 45,
    textAlign: 'center',
  },
  progressBar: {
    flex: 1,
    marginHorizontal: spacing.get('md'),
  },
  progressBarFill: {
    height: 6,
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.get('lg'),
    marginBottom: spacing.get('lg'),
  },
  volumeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.get('lg'),
  },
  volumeBar: {
    flex: 1,
    marginHorizontal: spacing.get('md'),
  },
  volumeBarFill: {
    height: 4,
  },
  qualityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.get('md'),
  },
  qualityButtons: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
  },
  qualityButton: {
    minWidth: 60,
  },
  infoCard: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  description: {
    marginVertical: spacing.get('md'),
    color: color.text.secondary,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: spacing.get('md'),
    gap: spacing.get('lg'),
  },
  statItem: {
    flex: 1,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    flexWrap: 'wrap',
  },
  actionsCard: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.get('sm'),
    marginBottom: spacing.get('lg'),
  },
  actionButton: {
    flex: 1,
  },
  downloadButton: {
    width: '100%',
  },
  relatedCard: {
    margin: spacing.get('lg'),
    padding: spacing.get('lg'),
  },
  relatedVideos: {
    gap: spacing.get('md'),
    marginTop: spacing.get('md'),
  },
  relatedItem: {
    flexDirection: 'row',
    gap: spacing.get('md'),
  },
  relatedThumbnail: {
    width: 120,
    height: 80,
    backgroundColor: color.background.secondary,
    borderRadius: 8,
  },
  relatedInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  relatedTitle: {
    marginBottom: spacing.get('xs'),
  },
  relatedMeta: {
    color: color.text.tertiary,
  },
  bottomSpacing: {
    height: spacing.get('xl'),
  },
});

export default VideoPlayerExample;