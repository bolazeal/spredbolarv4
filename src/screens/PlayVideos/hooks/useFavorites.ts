import { useState, useEffect } from 'react';
import { MovieItem, FavoriteItem } from '../PlayVideos.types';
import { getDataJson, storeDataJson } from '../../../helpers/api/Asyncstorage';

export const useFavorites = (movieItem?: MovieItem) => {
  const [isAddedToList, setIsAddedToList] = useState(false);
  const [showAddedPopup, setShowAddedPopup] = useState(false);

  // Check if movie is already in favorites
  useEffect(() => {
    const checkIfInFavorites = async () => {
      if (movieItem) {
        try {
          const favorites = await getDataJson('Favorites') || [];
          const isInFavorites = favorites.some((fav: any) =>
            fav.id === movieItem.id || fav.title === movieItem.title
          );
          setIsAddedToList(isInFavorites);
        } catch (error) {
          console.error('Error checking favorites:', error);
        }
      }
    };
    checkIfInFavorites();
  }, [movieItem]);

  const toggleFavorite = async (movieItem: MovieItem, actualTitle: string, actualThumbnail: string, actualGenre: string) => {
    if (!movieItem) return;

    try {
      const favorites = await getDataJson('Favorites') || [];
      const existingIndex = favorites.findIndex((fav: any) =>
        fav.id === movieItem.id || fav.title === movieItem.title
      );

      if (existingIndex >= 0) {
        // Remove from favorites
        favorites.splice(existingIndex, 1);
        setIsAddedToList(false);
      } else {
        // Add to favorites
        const favoriteItem: FavoriteItem = {
          id: movieItem.id || `fav-${Date.now()}`,
          title: movieItem.title || actualTitle,
          thumbnailUrl: movieItem.thumbnailUrl || actualThumbnail,
          addedAt: Date.now(),
          genre: movieItem.genre || actualGenre,
          rating: movieItem.rating,
          duration: movieItem.duration || '2h 30m',
          category: movieItem.category || 'movies',
          type: movieItem.type || 'Movie',
        };
        favorites.push(favoriteItem);
        setIsAddedToList(true);
        setShowAddedPopup(true);
      }

      await storeDataJson('Favorites', favorites);
    } catch (error) {
      console.error('Error updating favorites:', error);
    }
  };

  const hidePopup = () => {
    setShowAddedPopup(false);
  };

  return {
    isAddedToList,
    showAddedPopup,
    toggleFavorite,
    hidePopup,
  };
};