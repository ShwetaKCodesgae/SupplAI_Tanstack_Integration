import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import firebaseNotificationService from '../../services/FirebaseNotificationService';
import { getUserTopics, getNotificationPermissionStatus } from '../../utils/FirebaseUtils';

/**
 * Custom hook for Firebase notifications management
 * @param {Object} user - Current user object
 * @param {Object} options - Hook options
 * @returns {Object} Notification state and methods
 */
const useFirebaseNotifications = (user = null, options = {}) => {
  const { autoSubscribe = true, enableLogs = true } = options;

  // State
  const [isInitialized, setIsInitialized] = useState(false);
  const [fcmToken, setFcmToken] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState(null);
  const [subscribedTopics, setSubscribedTopics] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [lastNotification, setLastNotification] = useState(null);
  const [error, setError] = useState(null);

  // Log function
  const log = useCallback((message, data = null) => {
    if (enableLogs) {
      console.log(`🔔 [useFirebaseNotifications] ${message}`, data || '');
    }
  }, [enableLogs]);

  // Initialize Firebase notifications
  const initialize = useCallback(async () => {
    try {
      setError(null);
      log('Initializing Firebase notifications...');

      const result = await firebaseNotificationService.initialize();
      
      if (result.success) {
        setFcmToken(result.token);
        setIsInitialized(true);
        log('Firebase notifications initialized successfully', { token: result.token });

        // Get permission status
        const permStatus = await getNotificationPermissionStatus();
        setPermissionStatus(permStatus);

        // Auto-subscribe to topics if enabled and user is available
        if (autoSubscribe && user) {
          await subscribeToUserTopics();
        }

        return { success: true, token: result.token };
      } else {
        throw new Error(result.error);
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to initialize notifications';
      setError(errorMessage);
      log('Initialization failed', errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [autoSubscribe, user, log]);

  // Subscribe to user-specific topics
  const subscribeToUserTopics = useCallback(async () => {
    if (!user) {
      log('No user provided, skipping topic subscription');
      return { success: false, error: 'No user provided' };
    }

    try {
      const topics = getUserTopics(user);
      log('Subscribing to topics', topics);

      const results = await Promise.allSettled(
        topics.map(topic => firebaseNotificationService.subscribeToTopic(topic))
      );

      const successful = results.filter(result => result.status === 'fulfilled' && result.value.success);
      const failed = results.filter(result => result.status === 'rejected' || !result.value.success);

      setSubscribedTopics(successful.map((_, index) => topics[index]));

      if (failed.length > 0) {
        log('Some topic subscriptions failed', failed);
      }

      return {
        success: successful.length > 0,
        subscribed: successful.length,
        failed: failed.length,
        topics: topics
      };
    } catch (err) {
      const errorMessage = err.message || 'Failed to subscribe to topics';
      setError(errorMessage);
      log('Topic subscription failed', errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [user, log]);

  // Subscribe to a specific topic
  const subscribeToTopic = useCallback(async (topic) => {
    try {
      const result = await firebaseNotificationService.subscribeToTopic(topic);
      if (result.success) {
        setSubscribedTopics(prev => [...new Set([...prev, topic])]);
        log(`Subscribed to topic: ${topic}`);
      }
      return result;
    } catch (err) {
      const errorMessage = err.message || `Failed to subscribe to ${topic}`;
      setError(errorMessage);
      log('Topic subscription failed', errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [log]);

  // Unsubscribe from a specific topic
  const unsubscribeFromTopic = useCallback(async (topic) => {
    try {
      const result = await firebaseNotificationService.unsubscribeFromTopic(topic);
      if (result.success) {
        setSubscribedTopics(prev => prev.filter(t => t !== topic));
        log(`Unsubscribed from topic: ${topic}`);
      }
      return result;
    } catch (err) {
      const errorMessage = err.message || `Failed to unsubscribe from ${topic}`;
      setError(errorMessage);
      log('Topic unsubscription failed', errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [log]);

  // Request notification permissions
  const requestPermissions = useCallback(async () => {
    try {
      await firebaseNotificationService.requestUserPermission();
      const permStatus = await getNotificationPermissionStatus();
      setPermissionStatus(permStatus);
      log('Permission status updated', permStatus);
      return permStatus;
    } catch (err) {
      const errorMessage = err.message || 'Failed to request permissions';
      setError(errorMessage);
      log('Permission request failed', errorMessage);
      return { hasPermission: false, error: errorMessage };
    }
  }, [log]);

  // Get fresh FCM token
  const refreshToken = useCallback(async () => {
    try {
      const token = await firebaseNotificationService.getFCMToken();
      setFcmToken(token);
      log('Token refreshed', token);
      return { success: true, token };
    } catch (err) {
      const errorMessage = err.message || 'Failed to refresh token';
      setError(errorMessage);
      log('Token refresh failed', errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [log]);

  // Send token to backend
  const sendTokenToServer = useCallback(async (userId) => {
    if (!fcmToken) {
      const errorMessage = 'No FCM token available';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }

    try {
      const result = await firebaseNotificationService.sendTokenToServer(fcmToken, userId);
      log('Token sent to server', { userId, success: result.success });
      return result;
    } catch (err) {
      const errorMessage = err.message || 'Failed to send token to server';
      setError(errorMessage);
      log('Send token failed', errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [fcmToken, log]);

  // Clear notification error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Reset notification count
  const resetNotificationCount = useCallback(() => {
    setNotificationCount(0);
  }, []);

  // Show permission request dialog
  const showPermissionDialog = useCallback(() => {
    Alert.alert(
      'Enable Notifications',
      'Stay updated with important trip information, delivery status, and bonus opportunities. Allow notifications to get real-time updates.',
      [
        { text: 'Not Now', style: 'cancel' },
        { 
          text: 'Enable', 
          onPress: requestPermissions
        }
      ]
    );
  }, [requestPermissions]);

  // Setup notification event handlers
  useEffect(() => {
    if (!isInitialized) return;

    firebaseNotificationService.setEventHandlers({
      onForegroundMessage: (remoteMessage) => {
        setNotificationCount(prev => prev + 1);
        setLastNotification(remoteMessage);
        log('Foreground message received', remoteMessage);
      },
      onBackgroundMessage: (remoteMessage) => {
        log('Background message received', remoteMessage);
      },
      onNotificationOpenedApp: (remoteMessage) => {
        setLastNotification(remoteMessage);
        log('App opened from notification', remoteMessage);
      },
      onInitialNotification: (remoteMessage) => {
        setLastNotification(remoteMessage);
        log('App opened from quit state', remoteMessage);
      },
      onTokenRefresh: (token) => {
        setFcmToken(token);
        log('Token refreshed', token);
      },
    });
  }, [isInitialized, log]);

  // Auto-initialize on mount
  useEffect(() => {
    initialize();
  }, [initialize]);

  return {
    // State
    isInitialized,
    fcmToken,
    permissionStatus,
    subscribedTopics,
    notificationCount,
    lastNotification,
    error,
    
    // Methods
    initialize,
    subscribeToTopic,
    unsubscribeFromTopic,
    subscribeToUserTopics,
    requestPermissions,
    refreshToken,
    sendTokenToServer,
    clearError,
    resetNotificationCount,
    showPermissionDialog,
    
    // Computed properties
    hasPermission: permissionStatus?.hasPermission || false,
    canRequestPermission: permissionStatus?.canRequestPermission || false,
    isSubscribedToTopics: subscribedTopics.length > 0,
  };
};

export default useFirebaseNotifications;
