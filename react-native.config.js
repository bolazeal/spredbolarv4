module.exports = {
  dependencies: {
    'react-native-vector-icons': {
      platforms: {
        android: {
          sourceDir: '../node_modules/react-native-vector-icons/Fonts',
        },
      },
    },
    'react-native-gesture-handler': {
      platforms: {
        android: null, // Use auto-linking
      },
    },
  },
};