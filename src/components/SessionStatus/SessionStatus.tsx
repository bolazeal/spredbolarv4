import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LogoutButton } from '../LogoutButton/LogoutButton';

interface SessionStatusProps {
  showInProduction?: boolean;
  minimized?: boolean;
}

export const SessionStatus: React.FC<SessionStatusProps> = ({
  showInProduction = false,
  minimized = false,
}) => {
  // Mock auth state for development
  const authState = { lastLoginTime: Date.now(), rememberMe: true, sessionDuration: 7 * 24 * 60 * 60 * 1000 };
  const isAuthenticated = true;
  const userData = { email: 'dev@spred.com' };
  const [isExpanded, setIsExpanded] = useState(!minimized);
  const [timeRemaining, setTimeRemaining] = useState('');
  const fadeAnim = new Animated.Value(isExpanded ? 1 : 0.7);

  // Don't show in production unless explicitly allowed
  if (!__DEV__ && !showInProduction) {
    return null;
  }

  // Calculate time remaining for session
  useEffect(() => {
    if (isAuthenticated && authState.lastLoginTime && authState.rememberMe) {
      const interval = setInterval(() => {
        const currentTime = Date.now();
        const sessionAge = currentTime - (authState.lastLoginTime || 0);
        const remaining = authState.sessionDuration - sessionAge;
        
        if (remaining > 0) {
          const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
          const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
          const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
          
          if (days > 0) {
            setTimeRemaining(`${days}d ${hours}h`);
          } else if (hours > 0) {
            setTimeRemaining(`${hours}h ${minutes}m`);
          } else {
            setTimeRemaining(`${minutes}m`);
          }
        } else {
          setTimeRemaining('Expired');
        }
      }, 1000);

      return () => clearInterval(interval);
    } else {
      setTimeRemaining('');
    }
  }, [isAuthenticated, authState.lastLoginTime, authState.rememberMe, authState.sessionDuration]);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
    Animated.timing(fadeAnim, {
      toValue: !isExpanded ? 1 : 0.7,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const getStatusColor = () => {
    if (!isAuthenticated) return '#F44336'; // Red
    return '#4CAF50'; // Green
  };

  const getStatusText = () => {
    if (!isAuthenticated) return 'Not Authenticated';
    return 'Authenticated';
  };

  if (!isExpanded && minimized) {
    return (
      <TouchableOpacity 
        style={[styles.minimizedContainer, { backgroundColor: getStatusColor() }]}
        onPress={toggleExpanded}
      >
        <Text style={styles.minimizedText}>
          {isAuthenticated ? '🔒' : '🔓'}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <Animated.View 
      style={[
        styles.container, 
        { opacity: fadeAnim },
        isExpanded && styles.expanded
      ]}
    >
      <TouchableOpacity 
        style={styles.header}
        onPress={minimized ? toggleExpanded : undefined}
      >
        <View style={styles.statusRow}>
          <View style={[styles.statusIndicator, { backgroundColor: getStatusColor() }]} />
          <Text style={styles.statusText}>{getStatusText()}</Text>
          {minimized && (
            <Text style={styles.collapseButton}>▼</Text>
          )}
        </View>
      </TouchableOpacity>
      
      {isExpanded && (
        <View style={styles.details}>
          {isAuthenticated && (
            <>
              <Text style={styles.detailText}>
                User: {userData?.email || 'Unknown'}
              </Text>
              {authState.rememberMe && (
                <Text style={styles.detailText}>
                  Auto-login: Enabled ({timeRemaining})
                </Text>
              )}
              <Text style={styles.detailText}>
                Session: Valid
              </Text>
              
              <View style={styles.buttonContainer}>
                <LogoutButton 
                  title="Sign Out" 
                  style={styles.logoutButton}
                  textStyle={styles.logoutButtonText}
                  showConfirmation={false}
                />
              </View>
            </>
          )}
          
          {!isAuthenticated && (
            <Text style={styles.detailText}>
              Please sign in to access your account
            </Text>
          )}
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    borderRadius: 8,
    margin: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  expanded: {
    minHeight: 120,
  },
  minimizedContainer: {
    position: 'absolute',
    top: 50,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  minimizedText: {
    fontSize: 12,
  },
  header: {
    padding: 12,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  collapseButton: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  details: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  detailText: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 4,
  },
  buttonContainer: {
    marginTop: 8,
    alignItems: 'flex-end',
  },
  logoutButton: {
    backgroundColor: '#F44336',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  logoutButtonText: {
    fontSize: 12,
  },
});

export default SessionStatus;