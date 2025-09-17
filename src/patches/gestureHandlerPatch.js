// Monkey patch for Gesture Handler flushOperations issue
import { NativeModules } from 'react-native';

const { RNGestureHandlerModule } = NativeModules;

// Add the missing flushOperations method if it doesn't exist
if (RNGestureHandlerModule && !RNGestureHandlerModule.flushOperations) {
  RNGestureHandlerModule.flushOperations = () => {
    // Empty implementation to prevent the error
    console.log('Gesture Handler flushOperations patched');
  };
}

export default {};