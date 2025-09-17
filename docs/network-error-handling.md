# Network Error Handling - Spre Mobile App

## Overview

The Spre Mobile App now includes comprehensive network error handling and connectivity monitoring to provide a better user experience when dealing with connectivity issues.

## New Features

### 1. Network Connectivity Detection
- **Library**: `@react-native-community/netinfo`
- **Real-time monitoring**: Automatically detects network state changes
- **Connection types**: Identifies Wi-Fi, mobile data, ethernet, etc.
- **Internet reachability**: Tests actual internet connectivity, not just network connection

### 2. Enhanced Error States

#### NetworkError Component
- **Detailed diagnostics**: Shows connection type, reachability status
- **Smart retry**: Tests connection before retrying API calls
- **Visual indicators**: Uses icons and colors to indicate different states
- **Progressive disclosure**: Shows basic message with option to view details

#### Features:
- Connection status (Connected/Disconnected)
- Network type (Wi-Fi/Mobile Data/Ethernet)
- Internet reachability test results
- \"Test & Retry\" functionality

### 3. Network Status Indicator

#### AppBar Integration
- **Subtle indicator**: Shows in top-left when there are connection issues
- **Auto-hide**: Only appears when disconnected or having issues
- **Color-coded**: Red for disconnected, orange for issues, green for connected

### 4. Smart API Error Handling

#### NetworkUtils Class
Provides comprehensive error analysis:

```typescript
// Enhanced error handling
const errorInfo = await NetworkUtils.handleApiError(error);
// Returns: { isNetworkError, message, shouldRetry }
```

#### Error Classification:
- **Network errors**: Connection timeouts, DNS failures, no internet
- **Server errors**: 5xx status codes, gateway timeouts
- **Client errors**: 4xx status codes, authentication failures
- **Specific handling**: Different retry strategies for different error types

### 5. Hooks for Network State

#### useNetwork Hook
```typescript
const {
  isConnected,
  networkType,
  isInternetReachable,
  error,
  retry,
  testConnection
} = useNetwork();
```

## Implementation Details

### Files Added/Modified:

1. **New Files**:
   - `src/utils/networkUtils.ts` - Core network utilities
   - `src/hooks/useNetwork.ts` - React hook for network state
   - `src/components/NetworkStatus/` - Network status indicator

2. **Enhanced Files**:
   - `src/components/ErrorState/ErrorState.tsx` - Enhanced NetworkError component
   - `src/screens/Homepage/Homepage.tsx` - Integrated network error handling
   - `src/AppBar/AppBar.tsx` - Added network status indicator

### Error Handling Flow:

1. **API Request Fails** → `NetworkUtils.handleApiError()`
2. **Error Analysis** → Determines if network-related
3. **User Feedback** → Shows appropriate error message
4. **Smart Retry** → Tests connectivity before retrying
5. **Status Updates** → Real-time network status monitoring

### Network Status States:

| State | Color | Icon | Message |
|-------|-------|------|----------|
| Disconnected | Red | X | \"No Internet Connection\" |
| Connected but unreachable | Orange | Alert | \"Connection Issues\" |
| Connected | Green | Wi-Fi | \"Connected via [type]\" |

## Testing the Implementation

### Test Scenarios:

1. **No Internet Connection**:
   - Turn off Wi-Fi and mobile data
   - App should show NetworkError with detailed info
   - AppBar should show red status indicator

2. **Unstable Connection**:
   - Slow or intermittent connectivity
   - Should detect and show appropriate warnings

3. **Server Issues**:
   - API returns 5xx errors
   - Should differentiate from network issues
   - Appropriate retry behavior

### Manual Testing:

```bash
# Run the app
npx react-native run-android

# Test network states:
# 1. Airplane mode ON/OFF
# 2. Wi-Fi disconnect/reconnect
# 3. Mobile data toggle
```

## Benefits

1. **Better UX**: Users understand what's wrong and what they can do
2. **Reduced Support**: Clear error messages reduce confusion
3. **Smart Retry**: Avoids unnecessary API calls when offline
4. **Real-time Feedback**: Immediate updates when connectivity changes
5. **Progressive Enhancement**: Works even without perfect connectivity

## Configuration

### Network Test Settings:
```typescript
// Timeout for connectivity tests
const CONNECTIVITY_TIMEOUT = 5000; // 5 seconds

// Test URL for internet reachability
const TEST_URL = 'https://www.google.com/generate_204';
```

### Customization:
```typescript
// Show network status even when connected
<NetworkStatus showWhenConnected={true} />

// Custom retry handler
<NetworkError 
  onRetry={customRetryHandler}
  showDetailedInfo={true}
/>
```

## Future Enhancements

1. **Offline Mode**: Cache content for offline viewing
2. **Bandwidth Detection**: Adjust video quality based on connection
3. **Background Sync**: Queue actions when offline, sync when online
4. **Connection Quality**: Measure and display connection speed
5. **Smart Preloading**: Preload content on Wi-Fi connections

## Troubleshooting

### Common Issues:

1. **NetInfo not working**: Ensure autolinking is working properly
2. **Permissions**: Android may require network state permissions
3. **Build errors**: Check that the library is properly linked

### Debug Information:
```typescript
// Enable network debugging
NetworkUtils.getCurrentNetworkState().then(console.log);

// Test connectivity manually
NetworkUtils.testInternetConnectivity().then(console.log);
```

This implementation provides a robust foundation for handling network-related issues in the Spre Mobile App, significantly improving the user experience when dealing with connectivity problems.