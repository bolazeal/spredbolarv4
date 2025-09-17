import React, { useState } from 'react';
import {
  ScrollView,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Button,
  TextInput,
  Switch,
  ActivityIndicator,
  ProgressViewIOS,
  Platform,
  Alert,
  Image,
  Modal,
  TouchableWithoutFeedback
} from 'react-native';
import { useTheme } from '../../theme';
import { Icon } from '../../components/Icon';
import { ICONS } from '../../constants/icons';

const SimpleDesignSystemDemo: React.FC = () => {
  const { theme } = useTheme();

  // Helper function to format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // State for interactive components
  const [textInputValue, setTextInputValue] = useState('');
  const [switchValue, setSwitchValue] = useState(false);
  const [progressValue, setProgressValue] = useState(0.3);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedChip, setSelectedChip] = useState('all');
  const [customAlert, setCustomAlert] = useState({ visible: false, title: '', message: '' });
  const [toggleValue, setToggleValue] = useState(false);
  const [counterValue, setCounterValue] = useState(0);
  const [ratingValue, setRatingValue] = useState(3);
  const [searchValue, setSearchValue] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(100);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [videoQuality, setVideoQuality] = useState('HD');
  const [aspectRatio, setAspectRatio] = useState('fit');

  return (
    <>
      <ScrollView
        style={{ backgroundColor: theme.colors.background }}
        contentContainerStyle={styles.container}
      >
      <Text style={[styles.title, { color: theme.colors.text }]}>
        Spred Design System Demo
      </Text>

      {/* Typography Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Typography</Text>
        <Text style={[styles.heading1, { color: theme.colors.text }]}>Heading 1</Text>
        <Text style={[styles.heading2, { color: theme.colors.text }]}>Heading 2</Text>
        <Text style={[styles.body, { color: theme.colors.text }]}>Body text example with normal styling for regular content.</Text>
        <Text style={[styles.caption, { color: theme.colors.text }]}>Caption text for smaller information.</Text>
      </View>

      {/* Buttons Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Buttons</Text>
        <View style={styles.buttonRow}>
          <Button
            title="Primary Button"
            onPress={() => console.log('Primary pressed')}
            color={theme.colors.primary500}
          />
          <Button
            title="Secondary Button"
            onPress={() => console.log('Secondary pressed')}
            color={theme.colors.secondary500}
          />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.customButton, { backgroundColor: theme.colors.primary500 }]}
            onPress={() => console.log('Custom primary pressed')}
          >
            <Text style={styles.customButtonText}>Custom Primary</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.customButton, { backgroundColor: theme.colors.secondary500 }]}
            onPress={() => console.log('Custom secondary pressed')}
          >
            <Text style={styles.customButtonText}>Custom Secondary</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Cards Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Cards</Text>
        <View style={styles.cardRow}>
          <View style={[styles.card, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Default Card</Text>
            <Text style={[styles.cardText, { color: theme.colors.text }]}>This is a default card with border.</Text>
          </View>
          <View style={[styles.card, { backgroundColor: theme.colors.background, borderColor: theme.colors.primary500, borderWidth: 2 }]}>
            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>Primary Card</Text>
            <Text style={[styles.cardText, { color: theme.colors.text }]}>This card has primary border.</Text>
          </View>
        </View>
      </View>

      {/* Color Palette Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Color Palette</Text>
        <View style={styles.colorRow}>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.primary500 }]}>
            <Text style={styles.colorText}>Primary</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.secondary500 }]}>
            <Text style={styles.colorText}>Secondary</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.success500 }]}>
            <Text style={styles.colorText}>Success</Text>
          </View>
        </View>
        <View style={styles.colorRow}>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.warning500 }]}>
            <Text style={styles.colorText}>Warning</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.error500 }]}>
            <Text style={styles.colorText}>Error</Text>
          </View>
          <View style={[styles.colorBox, { backgroundColor: theme.colors.info500 }]}>
            <Text style={styles.colorText}>Info</Text>
          </View>
        </View>
      </View>

      {/* Spacing Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Spacing Examples</Text>
        <View style={[styles.spacingBox, { backgroundColor: theme.colors.primary500, height: 8 }]}>
          <Text style={styles.spacingText}>8px</Text>
        </View>
        <View style={[styles.spacingBox, { backgroundColor: theme.colors.primary500, height: 16 }]}>
          <Text style={styles.spacingText}>16px</Text>
        </View>
        <View style={[styles.spacingBox, { backgroundColor: theme.colors.primary500, height: 24 }]}>
          <Text style={styles.spacingText}>24px</Text>
        </View>
        <View style={[styles.spacingBox, { backgroundColor: theme.colors.primary500, height: 32 }]}>
          <Text style={styles.spacingText}>32px</Text>
        </View>
      </View>

      {/* Form Controls Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Form Controls</Text>

        {/* Text Input */}
        <Text style={[styles.subsectionTitle, { color: theme.colors.text }]}>Text Input</Text>
        <TextInput
          style={[
            styles.textInput,
            {
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.border,
              color: theme.colors.text,
            },
          ]}
          placeholder="Enter text here..."
          placeholderTextColor={theme.colors.placeholder}
          value={textInputValue}
          onChangeText={setTextInputValue}
        />

        {/* Switch */}
        <Text style={[styles.subsectionTitle, { color: theme.colors.text }]}>Switch</Text>
        <View style={styles.switchContainer}>
          <Switch
            value={switchValue}
            onValueChange={setSwitchValue}
            trackColor={{ false: '#555', true: theme.colors.primary500 }}
            thumbColor={switchValue ? '#fff' : '#ccc'}
          />
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>
            {switchValue ? 'Enabled' : 'Disabled'}
          </Text>
        </View>

      </View>

      {/* Progress & Loading Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Progress & Loading</Text>

        {/* Progress Bar */}
        <Text style={[styles.subsectionTitle, { color: theme.colors.text }]}>Progress Bar</Text>
        {Platform.OS === 'ios' ? (
          <ProgressViewIOS
            style={styles.progressBar}
            progress={progressValue}
            progressTintColor={theme.colors.primary500}
            trackTintColor={theme.colors.border}
          />
        ) : (
          <View style={[styles.progressBarAndroid, { backgroundColor: theme.colors.border }]}>
            <View
              style={[
                styles.progressBarAndroidFill,
                {
                  backgroundColor: theme.colors.primary500,
                  width: `${progressValue * 100}%`,
                },
              ]}
            />
          </View>
        )}

        <View style={styles.progressControls}>
          <TouchableOpacity
            style={[styles.progressButton, { backgroundColor: theme.colors.primary500 }]}
            onPress={() => setProgressValue(Math.min(1, progressValue + 0.1))}
          >
            <Text style={styles.progressButtonText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.progressButton, { backgroundColor: theme.colors.error500 }]}
            onPress={() => setProgressValue(Math.max(0, progressValue - 0.1))}
          >
            <Text style={styles.progressButtonText}>-</Text>
          </TouchableOpacity>
        </View>

        {/* Loading Indicators */}
        <Text style={[styles.subsectionTitle, { color: theme.colors.text }]}>Loading Indicators</Text>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={theme.colors.primary500} />
          <ActivityIndicator size="large" color={theme.colors.primary500} />
          <TouchableOpacity
            style={[styles.loadingButton, { backgroundColor: theme.colors.primary500 }]}
            onPress={() => {
              setIsLoading(true);
              setTimeout(() => setIsLoading(false), 2000);
            }}
          >
            <Text style={styles.loadingButtonText}>
              {isLoading ? 'Loading...' : 'Simulate Loading'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Avatar & Profile Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Avatars & Profiles</Text>

        <View style={styles.avatarContainer}>
          {/* Small Avatar */}
          <View style={[styles.avatarSmall, { backgroundColor: theme.colors.primary500 }]}>
            <Text style={styles.avatarText}>JD</Text>
          </View>

          {/* Medium Avatar */}
          <View style={[styles.avatarMedium, { backgroundColor: theme.colors.secondary500 }]}>
            <Text style={styles.avatarText}>AB</Text>
          </View>

          {/* Large Avatar */}
          <View style={[styles.avatarLarge, { backgroundColor: theme.colors.success500 }]}>
            <Icon name={ICONS.USER} size={24} color="#fff" />
          </View>
        </View>

        {/* Profile Cards */}
        <Text style={[styles.subsectionTitle, { color: theme.colors.text }]}>Profile Cards</Text>
        <View style={[styles.profileCard, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
          <View style={[styles.profileAvatar, { backgroundColor: theme.colors.primary500 }]}>
            <Text style={styles.profileAvatarText}>MK</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: theme.colors.text }]}>Mike Kofi</Text>
            <Text style={[styles.profileEmail, { color: 'rgba(255, 255, 255, 0.8)' }]}>mike@example.com</Text>
            <Text style={[styles.profileStatus, { color: '#FF8C00' }]}>Active</Text>
          </View>
        </View>
      </View>

      {/* Badges & Tags Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Badges & Tags</Text>

        <View style={styles.badgeContainer}>
          {/* Status Badges */}
          <View style={[styles.badge, { backgroundColor: theme.colors.success500 }]}>
            <Text style={styles.badgeText}>Active</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: theme.colors.warning500 }]}>
            <Text style={styles.badgeText}>Pending</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: theme.colors.error500 }]}>
            <Text style={styles.badgeText}>Inactive</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: theme.colors.info500 }]}>
            <Text style={styles.badgeText}>New</Text>
          </View>
        </View>

        {/* Interactive Tags */}
        <Text style={[styles.subsectionTitle, { color: theme.colors.text }]}>Filter Tags</Text>
        <View style={styles.tagContainer}>
          {['all', 'movies', 'series', 'trending'].map((tag) => (
            <TouchableOpacity
              key={tag}
              style={[
                styles.tag,
                {
                  backgroundColor: selectedChip === tag ? theme.colors.primary500 : theme.colors.background,
                  borderColor: theme.colors.border,
                },
              ]}
              onPress={() => setSelectedChip(tag)}
            >
              <Text
                style={[
                  styles.tagText,
                  { color: selectedChip === tag ? '#fff' : theme.colors.text },
                ]}
              >
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Notification Badges */}
        <Text style={[styles.subsectionTitle, { color: theme.colors.text }]}>Notification Badges</Text>
        <View style={styles.notificationContainer}>
          <View style={styles.notificationItem}>
            <Icon name={ICONS.BELL} size={24} color="#fff" />
            <View style={[styles.notificationBadge, { backgroundColor: theme.colors.error500 }]}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </View>
          <View style={styles.notificationItem}>
            <Icon name={ICONS.MAIL} size={24} color="#fff" />
            <View style={[styles.notificationBadge, { backgroundColor: theme.colors.warning500 }]}>
              <Text style={styles.notificationBadgeText}>12</Text>
            </View>
          </View>
          <View style={styles.notificationItem}>
            <Icon name={ICONS.HEART} size={24} color="#fff" />
            <View style={[styles.notificationBadge, { backgroundColor: theme.colors.success500 }]}>
              <Text style={styles.notificationBadgeText}>!</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Interactive Elements Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Interactive Elements</Text>

        <View style={styles.interactiveContainer}>
          {/* Alert Button */}
          <TouchableOpacity
            style={[styles.interactiveButton, { backgroundColor: theme.colors.primary500 }]}
            onPress={() => setCustomAlert({
              visible: true,
              title: 'Alert',
              message: 'This is a sample alert message!'
            })}
          >
            <Text style={styles.interactiveButtonText}>Show Alert</Text>
          </TouchableOpacity>

          {/* Long Press Button */}
          <TouchableOpacity
            style={[styles.interactiveButton, { backgroundColor: theme.colors.secondary500 }]}
            onLongPress={() => setCustomAlert({
                visible: true,
                title: 'Long Press',
                message: 'Button was long pressed!'
              })}
            delayLongPress={1000}
          >
            <Text style={styles.interactiveButtonText}>Long Press Me</Text>
          </TouchableOpacity>

          {/* Icon Button */}
          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
            onPress={() => console.log('Icon button pressed')}
          >
            <Icon name={ICONS.PLAY} size={20} color={theme.colors.primary500} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Divider & Separator Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Dividers & Separators</Text>

        <View style={styles.dividerContainer}>
          <Text style={[styles.dividerText, { color: theme.colors.text }]}>Content Above</Text>
          <View style={[styles.divider, { backgroundColor: theme.colors.border }]} />
          <Text style={[styles.dividerText, { color: theme.colors.text }]}>Content Below</Text>
        </View>

        <View style={styles.dividerContainer}>
          <Text style={[styles.dividerText, { color: theme.colors.text }]}>Section with text divider</Text>
          <View style={styles.textDividerContainer}>
            <View style={[styles.textDividerLine, { backgroundColor: theme.colors.border }]} />
            <Text style={[styles.textDividerText, { color: theme.colors.placeholder }]}>OR</Text>
            <View style={[styles.textDividerLine, { backgroundColor: theme.colors.border }]} />
          </View>
          <Text style={[styles.dividerText, { color: theme.colors.text }]}>Continue here</Text>
        </View>
      </View>

      {/* Toggle & Checkbox Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Toggles & Checkboxes</Text>

        <View style={styles.toggleContainer}>
          <View style={styles.toggleItem}>
            <Switch
              value={toggleValue}
              onValueChange={setToggleValue}
              trackColor={{ false: '#555', true: theme.colors.primary500 }}
              thumbColor={toggleValue ? '#fff' : '#ccc'}
            />
            <Text style={[styles.toggleLabel, { color: theme.colors.text }]}>
              {toggleValue ? 'Enabled' : 'Disabled'}
            </Text>
          </View>

          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={[
                styles.checkbox,
                {
                  backgroundColor: toggleValue ? theme.colors.primary500 : 'transparent',
                  borderColor: theme.colors.border
                }
              ]}
              onPress={() => setToggleValue(!toggleValue)}
            >
              {toggleValue && <Text style={styles.checkboxCheck}>✓</Text>}
            </TouchableOpacity>
            <Text style={[styles.toggleLabel, { color: theme.colors.text }]}>Custom Checkbox</Text>
          </View>
        </View>
      </View>

      {/* Counter & Stepper Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Counter & Stepper</Text>

        <View style={styles.counterContainer}>
          <TouchableOpacity
            style={[styles.counterButton, { backgroundColor: theme.colors.error500 }]}
            onPress={() => setCounterValue(Math.max(0, counterValue - 1))}
          >
            <Text style={styles.counterButtonText}>-</Text>
          </TouchableOpacity>

          <View style={[styles.counterDisplay, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
            <Text style={[styles.counterText, { color: theme.colors.text }]}>{counterValue}</Text>
          </View>

          <TouchableOpacity
            style={[styles.counterButton, { backgroundColor: theme.colors.success500 }]}
            onPress={() => setCounterValue(counterValue + 1)}
          >
            <Text style={styles.counterButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stepperContainer}>
          {[1, 2, 3, 4, 5].map((step) => (
            <TouchableOpacity
              key={step}
              style={[
                styles.stepperStep,
                {
                  backgroundColor: counterValue >= step ? theme.colors.primary500 : theme.colors.background,
                  borderColor: theme.colors.border
                }
              ]}
              onPress={() => setCounterValue(step)}
            >
              <Text style={[
                styles.stepperStepText,
                { color: counterValue >= step ? '#fff' : theme.colors.text }
              ]}>{step}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Rating & Stars Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Rating & Stars</Text>

        <View style={styles.ratingContainer}>
          <Text style={[styles.ratingText, { color: theme.colors.text }]}>Current Rating: {ratingValue}/5</Text>

          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRatingValue(star)}
              >
                <Text style={[
                  styles.star,
                  { color: star <= ratingValue ? '#FFD700' : theme.colors.border }
                ]}>
                  {star <= ratingValue ? '★' : '☆'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={[styles.ratingDisplay, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
          <Text style={[styles.ratingLabel, { color: theme.colors.text }]}>User Reviews</Text>
          <View style={styles.ratingRow}>
            <Text style={[styles.ratingScore, { color: theme.colors.primary500 }]}>4.2</Text>
            <View style={styles.smallStars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Text
                  key={star}
                  style={[
                    styles.smallStar,
                    { color: star <= 4 ? '#FFD700' : theme.colors.border }
                  ]}
                >
                  {star <= 4 ? '★' : '☆'}
                </Text>
              ))}
            </View>
            <Text style={[styles.ratingCount, { color: 'rgba(255, 255, 255, 0.8)' }]}>(128)</Text>
          </View>
        </View>
      </View>

      {/* Search & Input Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Search & Advanced Inputs</Text>

        <View style={styles.searchContainer}>
          <View style={[styles.searchInputContainer, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
            <Icon name={ICONS.SEARCH} size={20} color={theme.colors.placeholder} />
            <TextInput
              style={[styles.searchInput, { color: theme.colors.text }]}
              placeholder="Search..."
              placeholderTextColor={'rgba(255, 255, 255, 0.6)'}
              value={searchValue}
              onChangeText={setSearchValue}
            />
            {searchValue.length > 0 && (
              <TouchableOpacity onPress={() => setSearchValue('')}>
                <Icon name={ICONS.CLOSE} size={16} color={'rgba(255, 255, 255, 0.6)'} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.inputVariants}>
          <TextInput
            style={[
              styles.inputVariant,
              {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
                color: theme.colors.text
              }
            ]}
            placeholder="Standard input"
            placeholderTextColor={'rgba(255, 255, 255, 0.6)'}
          />

          <TextInput
            style={[
              styles.inputVariant,
              {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.primary500,
                color: theme.colors.text
              }
            ]}
            placeholder="Focused input"
            placeholderTextColor={'rgba(255, 255, 255, 0.6)'}
          />

          <TextInput
            style={[
              styles.inputVariant,
              {
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.error500,
                color: theme.colors.text
              }
            ]}
            placeholder="Error state"
            placeholderTextColor={'rgba(255, 255, 255, 0.6)'}
          />
        </View>
      </View>

      {/* Video Playback Components Section */}
      <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Video Playback Components</Text>

        {/* Video Player Container */}
        <View style={[styles.videoPlayerContainer, { backgroundColor: theme.colors.background }]}>

          {/* Video Display Area */}
          <View style={[styles.videoDisplay, { backgroundColor: theme.colors.surface }]}>
            {/* Video Overlay */}
            <View style={styles.videoOverlay}>

              {/* Top Overlay - Title and Back */}
              <View style={styles.topOverlay}>
                <TouchableOpacity style={styles.backButton}>
                  <Icon name={ICONS.ARROW_LEFT} size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.videoInfo}>
                  <Text style={[styles.videoTitle, { color: '#fff' }]}>Sample Video Title</Text>
                  <Text style={[styles.videoSubtitle, { color: 'rgba(255, 255, 255, 0.8)' }]}>
                    1080p • {formatTime(duration)}
                  </Text>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                  <Icon name={ICONS.MORE_VERTICAL} size={24} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Center Overlay - Play Button */}
              <View style={styles.centerOverlay}>
                <TouchableOpacity
                  style={[styles.playButton, { backgroundColor: 'rgba(0, 0, 0, 0.7)' }]}
                  onPress={() => setIsPlaying(!isPlaying)}
                >
                  <Icon name={isPlaying ? ICONS.PAUSE : ICONS.PLAY} size={36} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Bottom Overlay - Controls */}
              <View style={styles.bottomOverlay}>
                {/* Progress Bar */}
                <View style={styles.progressBarContainer}>
                  <Text style={[styles.timeText, { color: 'rgba(255, 255, 255, 0.9)' }]}>
                    {formatTime(currentTime)}
                  </Text>
                  <View style={[styles.progressBarTrack, { backgroundColor: 'rgba(255, 255, 255, 0.3)' }]}>
                    <View
                      style={[
                        styles.progressBarFill,
                        {
                          backgroundColor: theme.colors.primary500,
                          width: `${(currentTime / duration) * 100}%`
                        }
                      ]}
                    />
                  </View>
                  <Text style={[styles.timeText, { color: 'rgba(255, 255, 255, 0.9)' }]}>
                    {formatTime(duration)}
                  </Text>
                </View>

                {/* Control Buttons */}
                <View style={styles.controlBar}>
                  {/* Left Controls */}
                  <View style={styles.leftControls}>
                    <TouchableOpacity style={styles.controlButton}>
                      <Icon name={ICONS.SKIP_BACK} size={24} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.controlButton} onPress={() => setIsPlaying(!isPlaying)}>
                      <Icon name={isPlaying ? ICONS.PAUSE : ICONS.PLAY} size={24} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.controlButton}>
                      <Icon name={ICONS.SKIP_FORWARD} size={24} color="#fff" />
                    </TouchableOpacity>
                  </View>

                  {/* Center Controls */}
                  <View style={styles.centerControls}>
                    <TouchableOpacity style={styles.controlButton}>
                      <Icon name={volume > 0 ? ICONS.VOLUME_UP : ICONS.VOLUME_OFF} size={20} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.controlButton}>
                      <Icon name={ICONS.SUBTITLES} size={20} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.controlButton}>
                      <Icon name={ICONS.SETTINGS} size={20} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.controlButton}>
                      <Icon name={ICONS.CAST} size={20} color="#fff" />
                    </TouchableOpacity>
                  </View>

                  {/* Right Controls */}
                  <View style={styles.rightControls}>
                    <TouchableOpacity style={styles.controlButton} onPress={() => setIsFullscreen(!isFullscreen)}>
                      <Icon name={isFullscreen ? ICONS.MINIMIZE : ICONS.MAXIMIZE} size={20} color="#fff" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Settings Panel */}
          <View style={[styles.settingsPanel, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>

            {/* Playback Settings */}
            <View style={styles.settingsSection}>
              <Text style={[styles.settingsSectionTitle, { color: theme.colors.text }]}>Playback</Text>

              {/* Speed Control */}
              <View style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Playback Speed</Text>
                <View style={styles.settingValue}>
                  <Text style={[styles.settingValueText, { color: theme.colors.primary500 }]}>{playbackSpeed}x</Text>
                  <TouchableOpacity style={styles.chevronButton}>
                    <Icon name={ICONS.CHEVRON_RIGHT} size={16} color={theme.colors.text} />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Quality Control */}
              <View style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Quality</Text>
                <View style={styles.settingValue}>
                  <Text style={[styles.settingValueText, { color: theme.colors.primary500 }]}>{videoQuality}</Text>
                  <TouchableOpacity style={styles.chevronButton}>
                    <Icon name={ICONS.CHEVRON_RIGHT} size={16} color={theme.colors.text} />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Aspect Ratio Control */}
              <View style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Aspect Ratio</Text>
                <View style={styles.aspectRatioButtons}>
                  {['Fit', 'Crop', 'Stretch'].map((ratio) => (
                    <TouchableOpacity
                      key={ratio.toLowerCase()}
                      style={[
                        styles.aspectRatioButton,
                        {
                          backgroundColor: ratio.toLowerCase() === aspectRatio ? theme.colors.primary500 : 'transparent',
                          borderColor: theme.colors.border
                        }
                      ]}
                      onPress={() => setAspectRatio(ratio.toLowerCase())}
                    >
                      <Text style={[
                        styles.aspectRatioButtonText,
                        { color: ratio.toLowerCase() === aspectRatio ? '#fff' : theme.colors.text }
                      ]}>{ratio}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            {/* Audio Settings */}
            <View style={styles.settingsSection}>
              <Text style={[styles.settingsSectionTitle, { color: theme.colors.text }]}>Audio</Text>

              <View style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Audio Track</Text>
                <View style={styles.settingValue}>
                  <Text style={[styles.settingValueText, { color: theme.colors.primary500 }]}>English</Text>
                  <TouchableOpacity style={styles.chevronButton}>
                    <Icon name={ICONS.CHEVRON_RIGHT} size={16} color={theme.colors.text} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Volume</Text>
                <View style={styles.volumeControl}>
                  <Icon name={volume > 0 ? ICONS.VOLUME_UP : ICONS.VOLUME_OFF} size={16} color={theme.colors.text} />
                  <View style={[styles.volumeSlider, { backgroundColor: theme.colors.border }]}>
                    <View
                      style={[
                        styles.volumeFill,
                        {
                          backgroundColor: theme.colors.primary500,
                          width: `${volume * 100}%`
                        }
                      ]}
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* Subtitles Settings */}
            <View style={styles.settingsSection}>
              <Text style={[styles.settingsSectionTitle, { color: theme.colors.text }]}>Subtitles</Text>

              <View style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: theme.colors.text }]}>Subtitles</Text>
                <TouchableOpacity style={styles.toggleSwitch}>
                  <View style={[
                    styles.toggleTrack,
                    {
                      backgroundColor: true ? theme.colors.primary500 : theme.colors.border
                    }
                  ]}>
                    <View style={[
                      styles.toggleThumb,
                      {
                        backgroundColor: '#fff',
                        left: true ? 20 : 2
                      }
                    ]} />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Video Actions */}
        <View style={styles.videoActions}>
          <TouchableOpacity style={[styles.videoActionButton, { backgroundColor: theme.colors.success500 }]}>
            <Icon name={ICONS.DOWNLOAD} size={20} color="#fff" />
            <Text style={styles.videoActionText}>Download</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.videoActionButton, { backgroundColor: theme.colors.primary500 }]}>
            <Icon name={ICONS.SHARE} size={20} color="#fff" />
            <Text style={styles.videoActionText}>Share</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.videoActionButton, { backgroundColor: theme.colors.secondary500 }]}>
            <Icon name={ICONS.PLAYLIST_PLAY} size={20} color="#fff" />
            <Text style={styles.videoActionText}>Add to Playlist</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>

      {/* Custom Alert Modal */}
      <Modal
        visible={customAlert.visible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setCustomAlert({ visible: false, title: '', message: '' })}
      >
        <TouchableWithoutFeedback onPress={() => setCustomAlert({ visible: false, title: '', message: '' })}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.modalTitle, { color: theme.colors.text }]}>{customAlert.title}</Text>
                <Text style={[styles.modalMessage, { color: theme.colors.text }]}>{customAlert.message}</Text>
                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: '#FF8C00' }]}
                  onPress={() => setCustomAlert({ visible: false, title: '', message: '' })}
                >
                  <Text style={styles.modalButtonText}>OK</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 16,
  },
  // Typography styles
  heading1: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heading2: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  body: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  // Button styles
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  customButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Card styles
  cardRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
  },
  // Color styles
  colorRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  colorBox: {
    flex: 1,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Spacing styles
  spacingBox: {
    marginBottom: 12,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  spacingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Form controls styles
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    marginBottom: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  switchLabel: {
    marginLeft: 12,
    fontSize: 16,
  },
    // Progress & loading styles
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 12,
  },
  progressBarAndroid: {
    height: 8,
    borderRadius: 4,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressBarAndroidFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressControls: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  progressButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  loadingButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  loadingButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  // Avatar & profile styles
  avatarContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarMedium: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLarge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  profileAvatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    marginBottom: 2,
  },
  profileStatus: {
    fontSize: 12,
    fontWeight: '500',
  },
  // Badge & tag styles
  badgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 14,
    fontWeight: '500',
  },
  notificationContainer: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  notificationItem: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Interactive elements styles
  interactiveContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  interactiveButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  interactiveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    borderRadius: 12,
    padding: 20,
    minWidth: 280,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 22,
  },
  modalButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  // Divider & Separator styles
  dividerContainer: {
    marginBottom: 24,
  },
  dividerText: {
    fontSize: 14,
    marginBottom: 8,
  },
  divider: {
    height: 1,
    marginVertical: 8,
  },
  textDividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  textDividerLine: {
    flex: 1,
    height: 1,
  },
  textDividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    fontWeight: '500',
  },
  // Toggle & Checkbox styles
  toggleContainer: {
    gap: 16,
  },
  toggleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  toggleLabel: {
    marginLeft: 12,
    fontSize: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxCheck: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Counter & Stepper styles
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  counterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  counterDisplay: {
    minWidth: 60,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  counterText: {
    fontSize: 18,
    fontWeight: '600',
  },
  stepperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  stepperStep: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperStepText: {
    fontSize: 14,
    fontWeight: '600',
  },
  // Rating & Stars styles
  ratingContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  ratingText: {
    fontSize: 16,
    marginBottom: 12,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  star: {
    fontSize: 32,
  },
  ratingDisplay: {
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
  },
  ratingLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingScore: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  smallStars: {
    flexDirection: 'row',
    gap: 2,
  },
  smallStar: {
    fontSize: 16,
  },
  ratingCount: {
    fontSize: 14,
  },
  // Search & Input styles
  searchContainer: {
    marginBottom: 24,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  inputVariants: {
    gap: 12,
  },
  inputVariant: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  // Video Player styles
  videoPlayerContainer: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  videoDisplay: {
    height: 240,
    position: 'relative',
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },

  // Top Overlay
  topOverlay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 8,
    backgroundColor: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
  },
  backButton: {
    padding: 8,
  },
  videoInfo: {
    flex: 1,
    marginHorizontal: 16,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  videoSubtitle: {
    fontSize: 14,
  },
  moreButton: {
    padding: 8,
  },

  // Center Overlay
  centerOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Bottom Overlay
  bottomOverlay: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '500',
    minWidth: 40,
    textAlign: 'center',
  },
  progressBarTrack: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  progressBarFill: {
    height: 4,
    borderRadius: 2,
  },
  controlBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  centerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rightControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    padding: 8,
    borderRadius: 20,
  },

  // Settings Panel
  settingsPanel: {
    marginTop: 16,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
  settingsSection: {
    marginBottom: 20,
  },
  settingsSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  settingLabel: {
    fontSize: 14,
  },
  settingValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValueText: {
    fontSize: 14,
    fontWeight: '500',
  },
  chevronButton: {
    padding: 4,
    marginLeft: 8,
  },
  aspectRatioButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  aspectRatioButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  aspectRatioButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  volumeControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  volumeSlider: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  volumeFill: {
    height: 4,
    borderRadius: 2,
  },
  toggleSwitch: {
    padding: 4,
  },
  toggleTrack: {
    width: 44,
    height: 24,
    borderRadius: 12,
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    position: 'absolute',
    top: 2,
    elevation: 2,
  },
  videoActions: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  videoActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  videoActionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default SimpleDesignSystemDemo;