import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Text,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useTheme } from '../../../theme/ThemeContext';
import { Spacing } from '../../../theme/Variables';

interface ContentItem {
  id: string;
  title: string;
  genre?: string;
  imageUrl?: any;
  rating?: number;
  duration?: string;
  isLive?: boolean;
  isShort?: boolean;
}

interface WorkingCategoryScreenProps {
  navigation: any;
  route: any;
}

// Simple icon definitions to avoid import issues
const ICONS = {
  ARROW_LEFT: 'arrow-back',
  STAR: 'star',
  MOOD: 'mood',
  LIVE_TV: 'live-tv',
  PLAY_CIRCLE_FILLED: 'play-circle-filled',
  SPORTS: 'sports-soccer',
  INFO: 'info',
  MUSIC_NOTE: 'music-note',
  FILM: 'movie',
  CHILD_CARE: 'child-care',
};

// Mock data for different categories
const categoryData = {
  ORIGINALS: {
    title: 'SPRED ORIGINALS',
    icon: ICONS.STAR,
    color: '#F45303',
    description: 'Exclusive original content from SPRED creators',
    subcategories: ['All', 'Drama', 'Comedy', 'Action', 'Romance'],
    sections: [
      {
        title: 'POPULAR ORIGINALS',
        data: [
          { id: '1', title: 'The Chronicles of Naija', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '2', title: 'Lagos Nights', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '3', title: 'African Dreams', imageUrl: require('../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '4', title: 'Cultural Heritage', imageUrl: require('../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      },
      {
        title: 'NEW RELEASES',
        data: [
          { id: '5', title: 'Modern Love', imageUrl: require('../../../assets/posters/Muna_(film)_poster.jpg') },
          { id: '6', title: 'City Lights', imageUrl: require('../../../assets/posters/Dear-Affy-Poster-1.jpeg') },
          { id: '7', title: 'Breaking Free', imageUrl: require('../../../assets/posters/Last-Flight-to-Abuja-poster.jpg') },
          { id: '8', title: 'The Journey', imageUrl: require('../../../assets/posters/MV5BNDdmMDA2MTAtNmI2OS00YWY5LThlMjAtNjUzNTVmYWRmNzBkXkEyXkFqcGdeQXVyNjUyMTg2ODg@._V1_.jpg') },
        ]
      }
    ]
  },
  SKITS: {
    title: 'COMEDY SKITS',
    icon: ICONS.MOOD,
    color: '#FF9800',
    description: 'Hilarious comedy skits and shorts',
    subcategories: ['All', 'Popular', 'Trending', 'New', 'Top Rated'],
    sections: [
      {
        title: 'TRENDING SKITS',
        data: [
          { id: '9', title: 'Mark Angel Comedy', imageUrl: require('../../../assets/posters/PHOTO-2020-03-13-19-50-314.jpg') },
          { id: '10', title: 'Taooma', imageUrl: require('../../../assets/posters/October1_movie_poster.jpg') },
          { id: '11', title: 'Mr Macaroni', imageUrl: require('../../../assets/posters/30-Days-in-Atlanta1.jpg') },
          { id: '12', title: 'Broda Shaggi', imageUrl: require('../../../assets/posters/Broken-Rainbow-Poster.jpg') },
        ]
      }
    ]
  },
  MOVIES: {
    title: 'MOVIES',
    icon: ICONS.PLAY_CIRCLE_FILLED,
    color: '#2196F3',
    description: 'Feature films and cinematic experiences',
    subcategories: ['All', 'Action', 'Drama', 'Comedy', 'Romance', 'Horror'],
    sections: [
      {
        title: 'TOP MOVIES',
        data: [
          { id: '25', title: 'The Figurine', imageUrl: require('../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '26', title: 'Half of a Yellow Sun', imageUrl: require('../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '27', title: 'October 1', imageUrl: require('../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '28', title: 'The CEO', imageUrl: require('../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      }
    ]
  },
  SERIES: {
    title: 'TV SERIES',
    icon: ICONS.LIVE_TV,
    color: '#9C27B0',
    description: 'Binge-worthy series and shows',
    subcategories: ['All', 'Drama', 'Comedy', 'Action', 'Reality'],
    sections: [
      {
        title: 'TOP RATED SERIES',
        data: [
          { id: '17', title: 'The Johnsons', imageUrl: require('../../../assets/posters/Muna_(film)_poster.jpg') },
          { id: '18', title: 'Tinsel', imageUrl: require('../../../assets/posters/Dear-Affy-Poster-1.jpeg') },
          { id: '19', title: 'Hush', imageUrl: require('../../../assets/posters/Last-Flight-to-Abuja-poster.jpg') },
          { id: '20', title: 'Gidi Up', imageUrl: require('../../../assets/posters/MV5BNDdmMDA2MTAtNmI2OS00YWY5LThlMjAtNjUzNTVmYWRmNzBkXkEyXkFqcGdeQXVyNjUyMTg2ODg@._V1_.jpg') },
        ]
      }
    ]
  }
};

const WorkingCategoryScreen: React.FC<WorkingCategoryScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const { width: screenWidth } = Dimensions.get('window');

  const { category } = route.params;
  const categoryInfo = categoryData[category as keyof typeof categoryData];

  const [activeSubcategory, setActiveSubcategory] = useState('All');

  const handleSubcategoryChange = (subcategory: string) => {
    setActiveSubcategory(subcategory);
  };

  const handleContentPress = (id: string) => {
    navigation.navigate('PlayVideos', { id });
  };

  if (!categoryInfo) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Category not found</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: categoryInfo.color }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <View style={styles.categoryIcon}>
            <Text style={styles.iconText}>{categoryInfo.icon}</Text>
          </View>
          <View style={styles.categoryInfo}>
            <Text style={styles.categoryTitle}>{categoryInfo.title}</Text>
            <Text style={styles.categoryDescription}>{categoryInfo.description}</Text>
          </View>
        </View>
      </View>

      {/* Subcategory Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.subcategoryContainer}
        contentContainerStyle={styles.subcategoryContent}
      >
        {categoryInfo.subcategories.map((subcategory) => (
          <TouchableOpacity
            key={subcategory}
            style={[
              styles.subcategoryTab,
              activeSubcategory === subcategory && { backgroundColor: categoryInfo.color }
            ]}
            onPress={() => handleSubcategoryChange(subcategory)}
          >
            <Text style={[
              styles.subcategoryText,
              activeSubcategory === subcategory && { color: '#FFFFFF' }
            ]}>
              {subcategory}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Main Content */}
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {categoryInfo.sections.map((section, index) => (
          <View key={index} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.sectionContent}
            >
              {section.data.map((item: ContentItem) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.contentItem}
                  onPress={() => handleContentPress(item.id)}
                >
                  <Image
                    source={item.imageUrl}
                    style={styles.contentImage}
                    resizeMode="cover"
                  />
                  <Text style={styles.contentTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        ))}

        {/* Add bottom spacing for safe area */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconText: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  subcategoryContainer: {
    backgroundColor: '#1a1a1a',
    maxHeight: 50,
  },
  subcategoryContent: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  subcategoryTab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    marginRight: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  subcategoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  contentContainer: {
    paddingBottom: Spacing.xl,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  sectionContent: {
    paddingHorizontal: 16,
  },
  contentItem: {
    width: 120,
    marginRight: 12,
  },
  contentImage: {
    width: 120,
    height: 180,
    borderRadius: 8,
    marginBottom: 8,
  },
  contentTitle: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: Spacing.xxl,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  backText: {
    fontSize: 16,
    color: '#F45303',
  },
});

export default WorkingCategoryScreen;