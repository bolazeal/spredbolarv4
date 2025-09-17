import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  PanResponder,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme';
import { CustomText } from '../CustomText/CustomText';
import { Icon } from '../Icon';
import { ICONS } from '../../constants/icons';

interface VoiceRecorderProps {
  visible: boolean;
  onStartRecording: () => void;
  onStopRecording: (duration: number, audioPath?: string) => void;
  onCancelRecording: () => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  visible,
  onStartRecording,
  onStopRecording,
  onCancelRecording,
}) => {
  const { colors } = useTheme();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioLevels, setAudioLevels] = useState<number[]>([]);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (visible && !isRecording) {
      startRecording();
    } else if (!visible && isRecording) {
      stopRecording();
    }
  }, [visible]);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
        // Simulate audio levels
        const newLevel = Math.random() * 100;
        setAudioLevels(prev => [...prev.slice(-19), newLevel]);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setRecordingTime(0);
      setAudioLevels([]);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording]);

  const startRecording = () => {
    setIsRecording(true);
    onStartRecording();

    // Animate the record button
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopRecording = () => {
    setIsRecording(false);
    scaleAnim.setValue(1);
    onStopRecording(recordingTime);
  };

  const cancelRecording = () => {
    setIsRecording(false);
    scaleAnim.setValue(1);
    onCancelRecording();
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        // Allow sliding up to cancel
        if (gestureState.dy < -50) {
          cancelRecording();
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > -50) {
          stopRecording();
        }
      },
    })
  ).current;

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!visible) return null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cancel Area */}
      <TouchableOpacity
        style={styles.cancelArea}
        onPress={cancelRecording}
        activeOpacity={0.7}
      >
        <CustomText style={[styles.cancelText, { color: colors.textSecondary }]} fontSize={14}>
          Slide up to cancel
        </CustomText>
        <Icon name={ICONS.ARROW_UP} size={20} color={colors.textSecondary} />
      </TouchableOpacity>

      {/* Recording Interface */}
      <View style={styles.recordingContainer}>
        {/* Audio Visualizer */}
        <View style={styles.visualizerContainer}>
          {Array.from({ length: 20 }).map((_, index) => {
            const height = audioLevels[index] || Math.random() * 30 + 10;
            return (
              <View
                key={index}
                style={[
                  styles.audioBar,
                  {
                    height: isRecording ? height : 10,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            );
          })}
        </View>

        {/* Recording Time */}
        <CustomText style={[styles.timeText, { color: colors.text }]} fontSize={24} fontWeight="600">
          {formatTime(recordingTime)}
        </CustomText>

        {/* Recording Status */}
        <CustomText style={[styles.statusText, { color: colors.textSecondary }]} fontSize={14}>
          {isRecording ? 'Recording...' : 'Recording stopped'}
        </CustomText>

        {/* Record Button */}
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity
            style={[
              styles.recordButton,
              { backgroundColor: '#FF5252' }
            ]}
            onPress={stopRecording}
            {...panResponder.panHandlers}
          >
            <View style={styles.recordButtonInner}>
              <View style={styles.recordIcon} />
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Instructions */}
        <CustomText style={[styles.instructionsText, { color: colors.textSecondary }]} fontSize={12}>
          Tap to stop recording
        </CustomText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    zIndex: 1000,
  },
  cancelArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  cancelText: {
    marginBottom: 8,
  },
  recordingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
  },
  visualizerContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 60,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  audioBar: {
    flex: 1,
    marginHorizontal: 1,
    borderRadius: 2,
  },
  timeText: {
    marginBottom: 8,
  },
  statusText: {
    marginBottom: 40,
  },
  recordButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  recordButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  instructionsText: {
    textAlign: 'center',
  },
});

export default VoiceRecorder;