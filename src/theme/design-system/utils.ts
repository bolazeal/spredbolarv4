import { StyleHelpers } from './types';

export const styleUtils: StyleHelpers = {
  spacing: (value) => 16, // Default spacing value
  color: (path) => '#000000', // Default color
  shadow: (size) => ({}), // Default shadow
  radius: (size) => 8, // Default radius
};

export const { spacing, color, shadow, radius } = styleUtils;