# MovieDetails Screen Usage

## Overview
The MovieDetails screen provides a comprehensive view of movie information with toggle sections for "Synopsis", "Casts", and "Comments", plus an uploader section with a subscribe button.

## Features
- **Toggle Sections**: Switch between Synopsis, Casts, and Comments
- **Uploader Info**: Display uploader details with subscribe functionality
- **Share Functionality**: Allow users to share movie details
- **Comment System**: Add comments with ratings
- **Enhanced Details**: Additional information like writers, cinematographer, music, budget, etc.
- **Reviews Section**: Display user and critic reviews
- **Tags**: Show relevant tags for the movie
- **Responsive Design**: Optimized for mobile viewing
- **Dark Theme**: Consistent with app's dark theme

## Navigation

### Method 1: From PlayVideos Screen
Users can navigate from the PlayVideos screen to MovieDetails for more detailed information:

```typescript
// In PlayVideos screen
const handleViewDetails = () => {
  navigation.navigate('MovieDetails', { movie: videoData });
};
```

### Method 2: Programmatic Navigation
```typescript
import { useNavigation } from '@react-navigation/native';
import { transformMovieForDetails } from '../utils/movieDetailsHelper';

const navigation = useNavigation();

const navigateToMovieDetails = (movie: any) => {
  const movieData = transformMovieForDetails(movie);
  navigation.navigate('MovieDetails', { movie: movieData });
};
```

## Movie Data Structure
The screen expects a movie object with the following structure:

```typescript
{
  id: string;
  title: string;
  poster: string; // Image URL
  description?: string;
  genre?: string;
  duration?: string;
  year?: string;
  rating?: number;
  director?: string;
  language?: string;
  uploader: {
    name: string;
    avatar: string;
    subscribers: number;
  };
  casts?: Array<{
    name: string;
    role: string;
    character: string;
    image: string;
  }>;
  comments?: Array<{
    user: string;
    text: string;
    date: string;
    rating: number;
    likes: number;
    dislikes: number;
  }>;
  // Enhanced fields
  synopsis?: string;
  writers?: string[];
  cinematographer?: string;
  music?: string;
  budget?: string;
  boxOffice?: string;
  production?: string;
  awards?: string;
  reviews?: Array<{
    author: string;
    rating: number;
    comment: string;
  }>;
  tags?: string[];
  runtime?: string;
}
```

## Usage Instructions

1. **Navigate from PlayVideos**: Tap the "More" button in any section to view detailed information
2. **Toggle Sections**: Tap on "Synopsis", "Casts", or "Comments" to switch between sections
3. **Subscribe**: Tap the subscribe button to subscribe/unsubscribe from the uploader
4. **Share**: Use the share button to share movie details with others
5. **Comment**: Add your own comments and ratings in the comments section
6. **Watch Now**: Use the PLAY button to watch the movie

## Customization

To customize the MovieDetails screen:

1. **Styling**: Modify styles in `MovieDetails.tsx`
2. **Data Transform**: Update `transformMovieForDetails` helper function in `src/utils/movieDetailsHelper.ts`
3. **Additional Sections**: Add new toggle sections by updating the `sections` state
4. **New Features**: Extend functionality by adding new helper functions

## Helper Functions

The `movieDetailsHelper.ts` file provides several utility functions:

- `transformMovieForDetails(movie)`: Transforms various movie data formats into the expected structure
- `formatSubscribers(count)`: Formats subscriber counts (e.g., 1.2M, 500K)
- `formatDuration(minutes)`: Formats duration in hours and minutes

## Example Integration

```typescript
// In any component where you want to navigate to movie details
import { useNavigation } from '@react-navigation/native';
import { transformMovieForDetails } from '../utils/movieDetailsHelper';

const navigation = useNavigation();

const handleMoviePress = (movie: any) => {
  const movieData = transformMovieForDetails(movie);
  navigation.navigate('MovieDetails', { movie: movieData });
};
```

## Example Component

See `src/examples/MovieDetailsIntegration.tsx` for a complete example of how to integrate the MovieDetails screen into your application.