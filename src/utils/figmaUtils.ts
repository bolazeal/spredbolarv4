import figmaApi from '../services/figma/figmaApi';

/**
 * Utility function to download and cache Figma images
 */
export const downloadFigmaImage = async (fileId: string, nodeId: string): Promise<string | null> => {
  try {
    const response = await figmaApi.exportNodes(fileId, [nodeId], 'png');
    const imageUrls = response.data.images;
    
    if (imageUrls && imageUrls[nodeId]) {
      // Return the image URL
      return imageUrls[nodeId];
    }
    
    return null;
  } catch (error) {
    console.error('Error downloading Figma image:', error);
    return null;
  }
};

/**
 * Utility function to get component variations
 */
export const getComponentVariations = (components: any[], componentName: string): any[] => {
  return components.filter(component => 
    component.name.toLowerCase().includes(componentName.toLowerCase())
  );
};

/**
 * Utility function to search for components by name or description
 */
export const searchComponents = (components: any[], query: string): any[] => {
  const lowerQuery = query.toLowerCase();
  return components.filter(component => 
    component.name.toLowerCase().includes(lowerQuery) || 
    (component.description && component.description.toLowerCase().includes(lowerQuery))
  );
};

/**
 * Utility function to format Figma dates
 */
export const formatFigmaDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Utility function to get file thumbnail URL
 */
export const getFileThumbnailUrl = (fileId: string, nodeId?: string): string => {
  if (nodeId) {
    return `https://www.figma.com/file/${fileId}/?node-id=${encodeURIComponent(nodeId)}`;
  }
  return `https://www.figma.com/file/${fileId}`;
};

export default {
  downloadFigmaImage,
  getComponentVariations,
  searchComponents,
  formatFigmaDate,
  getFileThumbnailUrl,
};