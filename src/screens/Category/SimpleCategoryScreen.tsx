import React, { useState, useRef } from 'react';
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
  ImageSourcePropType,
} from 'react-native';
import { useTheme } from '../../../theme/ThemeContext';
import { Spacing } from '../../../theme/Variables';
import { AppHeader } from '../../../components/Streaming/AppHeader';
import { CategorySection } from '../../../components/Streaming/CategorySection';
import { Icon } from '../../../components/Icon/Icon';
import { ICONS } from '../../../constants/icons';

interface ContentItem {
  id: string;
  title: string;
  genre?: string;
  imageUrl?: ImageSourcePropType;
  rating?: number;
  duration?: string;
  isLive?: boolean;
  isShort?: boolean;
}

interface SimpleCategoryScreenProps {
  navigation: any;
  route: any;
}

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
          { id: '1', title: 'The Chronicles of Naija', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '2', title: 'Lagos Nights', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '3', title: 'African Dreams', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '4', title: 'Cultural Heritage', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      },
      {
        title: 'NEW RELEASES',
        data: [
          { id: '5', title: 'Modern Love', imageUrl: require('../../../../assets/posters/Muna_(film)_poster.jpg') },
          { id: '6', title: 'City Lights', imageUrl: require('../../../../assets/posters/Dear-Affy-Poster-1.jpeg') },
          { id: '7', title: 'Breaking Free', imageUrl: require('../../../../assets/posters/Last-Flight-to-Abuja-poster.jpg') },
          { id: '8', title: 'The Journey', imageUrl: require('../../../../assets/posters/MV5BNDdmMDA2MTAtNmI2OS00YWY5LThlMjAtNjUzNTVmYWRmNzBkXkEyXkFqcGdeQXVyNjUyMTg2ODg@._V1_.jpg') },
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
          { id: '9', title: 'Mark Angel Comedy', imageUrl: require('../../../../assets/posters/PHOTO-2020-03-13-19-50-314.jpg') },
          { id: '10', title: 'Taooma', imageUrl: require('../../../../assets/posters/October1_movie_poster.jpg') },
          { id: '11', title: 'Mr Macaroni', imageUrl: require('../../../../assets/posters/30-Days-in-Atlanta1.jpg') },
          { id: '12', title: 'Broda Shaggi', imageUrl: require('../../../../assets/posters/Broken-Rainbow-Poster.jpg') },
        ]
      },
      {
        title: 'VIRAL COMEDY',
        data: [
          { id: '13', title: 'Basketmouth Special', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '14', title: 'Aki and Pawpaw', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '15', title: 'Comedy Central', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '16', title: 'Laugh Out Loud', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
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
          { id: '17', title: 'The Johnsons', imageUrl: require('../../../../assets/posters/Muna_(film)_poster.jpg') },
          { id: '18', title: 'Tinsel', imageUrl: require('../../../../assets/posters/Dear-Affy-Poster-1.jpeg') },
          { id: '19', title: 'Hush', imageUrl: require('../../../../assets/posters/Last-Flight-to-Abuja-poster.jpg') },
          { id: '20', title: 'Gidi Up', imageUrl: require('../../../../assets/posters/MV5BNDdmMDA2MTAtNmI2OS00YWY5LThlMjAtNjUzNTVmYWRmNzBkXkEyXkFqcGdeQXVyNjUyMTg2ODg@._V1_.jpg') },
        ]
      },
      {
        title: 'NEW EPISODES',
        data: [
          { id: '21', title: 'Africa Magic', imageUrl: require('../../../../assets/posters/PHOTO-2020-03-13-19-50-314.jpg') },
          { id: '22', title: 'Studio Extra', imageUrl: require('../../../../assets/posters/October1_movie_poster.jpg') },
          { id: '23', title: 'Super Story', imageUrl: require('../../../../assets/posters/30-Days-in-Atlanta1.jpg') },
          { id: '24', title: 'Papa Ajasco', imageUrl: require('../../../../assets/posters/Broken-Rainbow-Poster.jpg') },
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
          { id: '25', title: 'The Figurine', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '26', title: 'Half of a Yellow Sun', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '27', title: 'October 1', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '28', title: 'The CEO', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      },
      {
        title: 'NEW RELEASES',
        data: [
          { id: '29', title: 'Chief Daddy', imageUrl: require('../../../../assets/posters/Muna_(film)_poster.jpg') },
          { id: '30', title: 'The Bling Lagosians', imageUrl: require('../../../../assets/posters/Dear-Affy-Poster-1.jpeg') },
          { id: '31', title: 'Your Excellency', imageUrl: require('../../../../assets/posters/Last-Flight-to-Abuja-poster.jpg') },
          { id: '32', title: 'Living in Bondage', imageUrl: require('../../../../assets/posters/MV5BNDdmMDA2MTAtNmI2OS00YWY5LThlMjAtNjUzNTVmYWRmNzBkXkEyXkFqcGdeQXVyNjUyMTg2ODg@._V1_.jpg') },
        ]
      }
    ]
  },
  LIVE: {
    title: 'LIVE STREAMS',
    icon: ICONS.LIVE_TV,
    color: '#F44336',
    description: 'Live events and streaming content',
    subcategories: ['All', 'Sports', 'Music', 'Events', 'News'],
    sections: [
      {
        title: 'NOW LIVE',
        data: [
          { id: '33', title: 'Lagos Fashion Week', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '34', title: 'AFCON Live', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '35', title: 'Music Concert', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '36', title: 'Comedy Special', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      },
      {
        title: 'UPCOMING LIVE',
        data: [
          { id: '37', title: 'Award Show', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '38', title: 'Football Match', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '39', title: 'Live Podcast', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '40', title: 'Theater Performance', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      }
    ]
  },
  SPORTS: {
    title: 'SPORTS',
    icon: ICONS.SPORTS,
    color: '#4CAF50',
    description: 'Sports events and highlights',
    subcategories: ['All', 'Football', 'Basketball', 'Tennis', 'Other'],
    sections: [
      {
        title: 'LIVE SPORTS',
        data: [
          { id: '41', title: 'Football Match', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '42', title: 'Basketball Game', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '43', title: 'Tennis Tournament', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '44', title: 'Athletics', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      },
      {
        title: 'SPORTS HIGHLIGHTS',
        data: [
          { id: '45', title: 'Match Highlights', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '46', title: 'Best Goals', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '47', title: 'Player Interviews', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '48', title: 'Sports News', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      }
    ]
  },
  NEWS: {
    title: 'NEWS',
    icon: ICONS.INFO,
    color: '#607D8B',
    description: 'Latest news and updates',
    subcategories: ['All', 'Politics', 'Business', 'Entertainment', 'Sports'],
    sections: [
      {
        title: 'BREAKING NEWS',
        data: [
          { id: '49', title: 'Headline News', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '50', title: 'Politics Update', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '51', title: 'Business News', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '52', title: 'Entertainment News', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      },
      {
        title: 'NEWS ANALYSIS',
        data: [
          { id: '53', title: 'Expert Analysis', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '54', title: 'Market Update', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '55', title: 'Technology News', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '56', title: 'World News', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      }
    ]
  },
  MUSIC: {
    title: 'MUSIC',
    icon: ICONS.MUSIC_NOTE,
    color: '#9C27B0',
    description: 'Music videos and concerts',
    subcategories: ['All', 'Afrobeats', 'Hip Hop', 'Gospel', 'Traditional'],
    sections: [
      {
        title: 'TRENDING MUSIC',
        data: [
          { id: '57', title: 'Latest Hits', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '58', title: 'Music Videos', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '59', title: 'Live Performances', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '60', title: 'Concerts', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      },
      {
        title: 'MUSIC PLAYLISTS',
        data: [
          { id: '61', title: 'Afrobeats Mix', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '62', title: 'Throwback Hits', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '63', title: 'Gospel Music', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '64', title: 'Hip Hop Collection', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      }
    ]
  },
  DRAMA: {
    title: 'DRAMA',
    icon: ICONS.FILM,
    color: '#E91E63',
    description: 'Dramatic series and movies',
    subcategories: ['All', 'Romance', 'Family', 'Thriller', 'Historical'],
    sections: [
      {
        title: 'POPULAR DRAMA',
        data: [
          { id: '65', title: 'Romantic Stories', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '66', title: 'Family Dramas', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '67', title: 'Thriller Series', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '68', title: 'Historical Dramas', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      },
      {
        title: 'DRAMA SERIES',
        data: [
          { id: '69', title: 'Love Stories', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '70', title: 'Family Sagas', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '71', title: 'Suspense Dramas', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '72', title: 'Period Dramas', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      }
    ]
  },
  DOCUMENTARY: {
    title: 'DOCUMENTARIES',
    icon: ICONS.INFO,
    color: '#4CAF50',
    description: 'Educational and informative documentaries',
    subcategories: ['All', 'Nature', 'History', 'Science', 'Biography'],
    sections: [
      {
        title: 'FEATURED DOCUMENTARIES',
        data: [
          { id: '73', title: 'Wildlife Stories', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '74', title: 'Historical Events', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '75', title: 'Science Discoveries', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '76', title: 'Biographies', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      },
      {
        title: 'DOCUMENTARY SERIES',
        data: [
          { id: '77', title: 'Nature Series', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '78', title: 'History Channel', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '79', title: 'Science Documentaries', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '80', title: 'True Stories', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      }
    ]
  },
  KIDS: {
    title: 'KIDS',
    icon: ICONS.CHILD_CARE,
    color: '#00BCD4',
    description: 'Children\'s content and cartoons',
    subcategories: ['All', 'Cartoons', 'Educational', 'Animation', 'Music'],
    sections: [
      {
        title: 'POPULAR KIDS CONTENT',
        data: [
          { id: '81', title: 'Cartoon Series', imageUrl: require('../../../../assets/actors-hero/Linda-Osifo.png') },
          { id: '82', title: 'Educational Shows', imageUrl: require('../../../../assets/actors-hero/Deyemi-Okanlawon-Net-Worth-And-Biography.webp') },
          { id: '83', title: 'Kids Movies', imageUrl: require('../../../../assets/actors-hero/Ramsey-Nouah.jpg') },
          { id: '84', title: 'Children\'s Music', imageUrl: require('../../../../assets/actors-hero/AY-Comedian.jpg') },
        ]
      },
      {
        title: 'LEARNING FOR KIDS',
        data: [
          { id: '85', title: 'ABC Learning', imageUrl: require('../../../../assets/posters/Arbitration2-723x1024.jpg') },
          { id: '86', title: 'Numbers & Math', imageUrl: require('../../../../assets/posters/GRUDGE-OFFICIAL-724x1024.jpg') },
          { id: '87', title: 'Science for Kids', imageUrl: require('../../../../assets/posters/Stalker-Nollywood-Movie.jpg') },
          { id: '88', title: 'Language Learning', imageUrl: require('../../../../assets/posters/dbc799ca49f393711afc77866fcbfe37.jpg') },
        ]
      }
    ]
  }
};

export const SimpleCategoryScreen: React.FC<SimpleCategoryScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors } = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);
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
          <Icon name={ICONS.ARROW_LEFT} size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <View style={styles.categoryIcon}>
            <Icon name={categoryInfo.icon as any} size={32} color="#FFFFFF" />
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
        ref={scrollViewRef}
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {categoryInfo.sections.map((section, index) => (
          <CategorySection
            key={index}
            title={section.title}
            data={section.data}
            onMorePress={() => {}}
            onContentPress={handleContentPress}
            icon={categoryInfo.icon}
          />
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