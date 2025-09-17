import { LogBox } from 'react-native';

// Suppress specific warnings that are known and handled
LogBox.ignoreLogs([
  'Failed prop type: Invalid props.style key \'elevation\' supplied to \'Image\'',
  'VirtualizedLists should never be nested inside plain ScrollViews',
  'Rendered more hooks than during the previous render',
]);

export default LogBox;