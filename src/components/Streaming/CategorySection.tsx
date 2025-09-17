import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { Spacing, Colors } from '../../theme/Variables';
import { PosterCard } from './PosterCard';
import { Icon } from '../../components/Icon/Icon';
import { ICONS } from '../../constants/icons';

interface ContentItem {
  id: string;
  title: string;
  imageUrl: any;
  isLive?: boolean;
  isShort?: boolean;
}

interface CategorySectionProps {
  title: string;
  data: ContentItem[];
  onMorePress?: () => void;
  onContentPress?: (id: string) => void;
  isLive?: boolean;
  icon?: string;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  title,
  data,
  onMorePress,
  onContentPress,
  isLive = false,
  icon,
}) => {
  const { colors } = useTheme();

  const renderPosterCard = ({ item }: { item: any }) => (
    <PosterCard
      title={item.title}
      imageUrl={item.imageUrl}
      onPress={() => onContentPress?.(item.id)}
      isLive={item.isLive || false}
      width={isLive ? 160 : (item.isShort ? 90 : undefined)}
      height={isLive ? 90 : (item.isShort ? 140 : undefined)}
    />
  );

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <View style={isLive ? styles.liveTitleBackground : styles.titleBackground}>
          <View style={styles.titleContainer}>
            {icon && (
              <Icon name={icon as any} size={20} color={isLive ? '#fff' : colors.text} style={styles.titleIcon} />
            )}
            <Text style={[styles.title, { color: isLive ? '#fff' : colors.text }]}>
              {title}
              {isLive && (
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700', marginLeft: 8 }}>
                  ● LIVE
                </Text>
              )}
            </Text>
          </View>
          <TouchableOpacity onPress={onMorePress} style={styles.moreButton}>
            <Text style={[styles.moreText, { color: isLive ? '#fff' : Colors.primary500 }]}>
              MORE
            </Text>
            <Icon name="chevron-right" size={16} color={isLive ? '#fff' : Colors.primary500} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Horizontal Content List */}
      <FlatList
        data={data}
        renderItem={renderPosterCard}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.posterList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>
              No content available
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  titleBackground: {
    backgroundColor: '#2A2A2A',
    height: 40,
    paddingHorizontal: Spacing.md,
    borderRadius: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveTitleBackground: {
    backgroundColor: '#D32F2F',
    height: 40,
    paddingHorizontal: Spacing.md,
    borderRadius: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleIcon: {
    marginRight: Spacing.xs,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
    lineHeight: 22,
  },
  moreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary500,
    marginRight: 4,
    letterSpacing: 0.5,
  },
  posterList: {
    paddingHorizontal: 0,
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    width: 200,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
});

