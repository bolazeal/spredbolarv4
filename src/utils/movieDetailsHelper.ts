// Helper function to transform movie data for MovieDetails screen
export const transformMovieForDetails = (movie: any) => {
  // Ensure all values are properly formatted as strings to prevent rendering errors
  const formatValue = (value: any, defaultValue = 'N/A'): string => {
    if (value === null || value === undefined) return defaultValue;
    if (typeof value === 'string') return value || defaultValue;
    if (typeof value === 'number') return value.toString();
    if (typeof value === 'object') return JSON.stringify(value);
    return defaultValue;
  };

  const formatArray = (value: any, separator = ', '): string => {
    if (!value) return 'N/A';
    if (Array.isArray(value)) {
      return value.map(item => 
        typeof item === 'object' ? (item.name || item.title || JSON.stringify(item)) : item
      ).join(separator) || 'N/A';
    }
    if (typeof value === 'string') return value;
    return 'N/A';
  };

  return {
    id: formatValue(movie.id || movie.movieId || Math.random().toString(36).substr(2, 9)),
    title: formatValue(movie.title || movie.name || 'Untitled Movie'),
    year: formatValue(movie.year || movie.releaseYear || movie.release_date?.substring(0, 4) || 'N/A'),
    rating: movie.rating || movie.vote_average || 0,
    duration: formatValue(movie.duration || movie.runtime || 'N/A'),
    genre: formatValue(movie.genre || formatArray(movie.genres) || 'Unknown'),
    description: formatValue(movie.description || movie.overview || 'No description available for this movie.'),
    director: formatValue(movie.director || formatArray(movie.directors) || 'N/A'),
    language: formatValue(movie.language || movie.original_language || 'N/A'),
    poster: formatValue(movie.thumbnailUrl || movie.poster || movie.image || 'https://via.placeholder.com/120x180'),
    thumbnail: formatValue(movie.thumbnail || movie.poster || 'https://via.placeholder.com/120x180'),
    uploader: {
      name: formatValue(movie.uploaderName || movie.uploader?.name || movie.channelTitle || 'Unknown Uploader'),
      avatar: formatValue(movie.uploaderAvatar || movie.uploader?.avatar || movie.channelThumbnail || 'https://via.placeholder.com/50'),
      subscribers: movie.uploaderSubscribers || movie.uploader?.subscribers || movie.channelSubscribers || Math.floor(Math.random() * 1000000),
    },
    casts: Array.isArray(movie.casts) ? movie.casts.map(cast => ({
      name: formatValue(cast.name || cast.actor || 'Unknown Actor'),
      role: formatValue(cast.role || cast.character || 'Actor'),
      character: formatValue(cast.character || cast.role || 'Character'),
      image: formatValue(cast.image || cast.avatar || 'https://via.placeholder.com/60'),
    })) : [
      // Sample cast data if not provided
      {
        name: 'Actor Name',
        role: 'Main Character',
        character: 'Protagonist',
        image: 'https://via.placeholder.com/60',
      },
      {
        name: 'Supporting Actor',
        role: 'Supporting Role',
        character: 'Key Character',
        image: 'https://via.placeholder.com/60',
      },
    ],
    comments: Array.isArray(movie.comments) ? movie.comments.map(comment => ({
      user: formatValue(comment.user || comment.author || 'Anonymous'),
      text: formatValue(comment.text || comment.comment || 'No comment'),
      date: formatValue(comment.date || comment.created_at || 'Unknown date'),
      rating: comment.rating || comment.vote || 0,
      likes: comment.likes || comment.upvotes || 0,
      dislikes: comment.dislikes || comment.downvotes || 0,
    })) : [
      // Sample comments if not provided
      {
        user: 'MovieFan',
        text: 'Great movie! Really enjoyed watching it.',
        date: '2 days ago',
        rating: 4,
        likes: Math.floor(Math.random() * 100),
        dislikes: Math.floor(Math.random() * 10),
      },
      {
        user: 'CinemaLover',
        text: 'Amazing storyline and excellent acting.',
        date: '1 week ago',
        rating: 5,
        likes: Math.floor(Math.random() * 150),
        dislikes: Math.floor(Math.random() * 5),
      },
    ],
    // Additional fields for enhanced details
    synopsis: formatValue(movie.synopsis || movie.description || movie.overview),
    writers: Array.isArray(movie.writers) ? formatArray(movie.writers) : formatValue(movie.writer || formatArray(movie.writers) || 'N/A'),
    cinematographer: formatValue(movie.cinematographer || 'N/A'),
    music: formatValue(movie.music || movie.composer || 'N/A'),
    budget: formatValue(movie.budget || 'N/A'),
    boxOffice: formatValue(movie.boxOffice || movie.revenue || 'N/A'),
    production: formatValue(movie.production || formatArray(movie.production_companies) || 'N/A'),
    awards: formatValue(movie.awards || 'N/A'),
    reviews: Array.isArray(movie.reviews) ? movie.reviews.map(review => ({
      author: formatValue(review.author || review.user || 'Anonymous'),
      rating: review.rating || review.vote || 0,
      comment: formatValue(review.comment || review.text || 'No review text'),
    })) : [
      {
        author: 'Film Critic',
        rating: Math.floor(Math.random() * 3) + 3, // 3-5 stars
        comment: 'A compelling film with strong performances and excellent direction.',
      },
      {
        author: 'Movie Enthusiast',
        rating: Math.floor(Math.random() * 3) + 3, // 3-5 stars
        comment: 'Well-crafted storytelling with beautiful cinematography.',
      },
    ],
    tags: Array.isArray(movie.tags) ? formatArray(movie.tags) : formatValue(movie.keywords || formatArray(movie.tags) || 'N/A'),
    runtime: formatValue(movie.runtime || movie.duration || 'N/A'),
  };
};

// Helper function to format subscriber count
export const formatSubscribers = (count: number) => {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  } else if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
};

// Helper function to format movie duration
export const formatDuration = (minutes: number) => {
  if (!minutes) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};