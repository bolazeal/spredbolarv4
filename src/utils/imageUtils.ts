// Simple hash function for generating consistent colors from strings
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return hash;
}

// Convert hash to a 6-character hex color
function hashToColor(hash: number): string {
  // Make sure we get a positive number first
  const positiveHash = Math.abs(hash);
  // Convert to hex and take the first 6 characters
  return positiveHash.toString(16).substring(0, 6).padEnd(6, '0');
}

// Define reliable fallback image URLs for different content types
const fallbackImages = {
  action: 'https://via.placeholder.com/300x450/e74c3c/FFFFFF?text=Action',
  comedy: 'https://via.placeholder.com/300x450/f39c12/FFFFFF?text=Comedy',
  drama: 'https://via.placeholder.com/300x450/3498db/FFFFFF?text=Drama',
  horror: 'https://via.placeholder.com/300x450/2c3e50/FFFFFF?text=Horror',
  scifi: 'https://via.placeholder.com/300x450/9b59b6/FFFFFF?text=Sci-Fi',
  romance: 'https://via.placeholder.com/300x450/e84393/FFFFFF?text=Romance',
  documentary: 'https://via.placeholder.com/300x450/27ae60/FFFFFF?text=Documentary',
  thriller: 'https://via.placeholder.com/300x450/8e44ad/FFFFFF?text=Thriller',
  mystery: 'https://via.placeholder.com/300x450/2980b9/FFFFFF?text=Mystery',
  animation: 'https://via.placeholder.com/300x450/f1c40f/FFFFFF?text=Animation',
  family: 'https://via.placeholder.com/300x450/16a085/FFFFFF?text=Family',
  default: 'https://via.placeholder.com/300x450/F45303/FFFFFF?text=Movie',
};

// Function to get a reliable fallback image URL based on content title and type
export const getFallbackImage = (title: string, type?: string) => {
  // Normalize title and type
  const normalizedTitle = title.toLowerCase();
  const normalizedType = type ? type.toLowerCase() : '';
  
  // Check if type matches any of our fallback categories
  for (const [category, url] of Object.entries(fallbackImages)) {
    if (normalizedType.includes(category) || normalizedTitle.includes(category)) {
      return url;
    }
  }
  
  // If no match found, use a color-based fallback with the title
  const hash = hashString(title);
  const color = hashToColor(hash);
  
  // Use a simple placeholder with the title
  return `https://via.placeholder.com/300x450/${color}/FFFFFF?text=${encodeURIComponent(title.substring(0, 20))}`;
};

// Function to generate a random image from Unsplash based on content type
export const getRandomImageByType = (type: string = 'movie', width: number = 300, height: number = 450) => {
  // Map content types to appropriate Unsplash search terms
  const typeMap: Record<string, string> = {
    'Action': 'action+movie+poster',
    'Comedy': 'comedy+movie+poster',
    'Drama': 'drama+movie+poster',
    'Horror': 'horror+movie+poster',
    'Sci-Fi': 'scifi+movie+poster',
    'Romance': 'romance+movie+poster',
    'Documentary': 'documentary+poster',
    'Thriller': 'thriller+movie+poster',
    'Mystery': 'mystery+movie+poster',
    'Animation': 'animation+movie+poster',
    'Family': 'family+movie+poster',
  };
  
  // Determine the search term
  let searchTerm = 'movie+poster';
  for (const [key, value] of Object.entries(typeMap)) {
    if (type.includes(key)) {
      searchTerm = value;
      break;
    }
  }
  
  // Ensure uniqueness by adding a random seed
  const seed = Math.floor(Math.random() * 1000);
  
  // Return Unsplash source URL
  return `https://source.unsplash.com/random/${width}x${height}/?${searchTerm}&sig=${seed}`;
};

export default {
  getFallbackImage,
  getRandomImageByType,
  fallbackImages
};