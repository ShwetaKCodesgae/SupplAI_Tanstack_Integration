// NotificationHandler.js
import { useEffect, useRef } from 'react';
import { Alert, Platform, AppState } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import firebaseNotificationService from '../services/FirebaseNotificationService';
import {
  parseNotificationData,
  handleNotificationAction,
  logNotificationEvent,
  NOTIFICATION_TYPES,
} from '../utils/FirebaseUtils';
import ToastMessage from './ToastMessage';

const NotificationHandler = () => {
  const navigation = useNavigation();
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const initializeNotifications = async () => {
      try {
        const result = await firebaseNotificationService.initialize();

        if (result.success) {
          console.log('✅ Firebase notifications initialized successfully');

          // Setup event handlers
          firebaseNotificationService.setEventHandlers({
            onForegroundMessage: handleForegroundMessage,
            onBackgroundMessage: handleBackgroundMessage,
            onNotificationOpenedApp: handleNotificationOpenedApp,
            onInitialNotification: handleInitialNotification,
            onTokenRefresh: handleTokenRefresh,
          });

          // Subscribe to default topics
          await subscribeToDefaultTopics();
        } else {
          console.error(
            '❌ Failed to initialize Firebase notifications:',
            result.error,
          );
          ToastMessage.error('Failed to setup notifications');
        }
      } catch (error) {
        console.error('❌ Notification initialization error:', error);
      }
    };

    initializeNotifications();

    // Listen to app state changes
    const handleAppStateChange = nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        console.log('📱 App has come to the foreground');
        // Handle any pending notifications when app becomes active
      }
      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    // Cleanup function
    return () => {
      subscription?.remove();
      firebaseNotificationService.cleanup();
    };
  }, []);

  // Handle foreground messages
  const handleForegroundMessage = remoteMessage => {
    console.log('📩 Foreground message received:', remoteMessage);

    const notificationData = parseNotificationData(remoteMessage);
    logNotificationEvent('received_foreground', notificationData);

    // Show toast or local notification for foreground messages
    if (notificationData) {
      const { title, body, type, priority } = notificationData;

      // Show different UI based on notification type
      if (type === NOTIFICATION_TYPES.EMERGENCY) {
        Alert.alert(
          title || 'Emergency Alert',
          body || 'You have an emergency notification',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'View',
              onPress: () =>
                handleNotificationAction(notificationData, navigation),
            },
          ],
        );
      } else {
        ToastMessage.success(
          body || 'You have a new notification',
          title || 'Notification',
          () => handleNotificationAction(notificationData, navigation),
        );
      }
    }
  };

  // Handle background messages
  const handleBackgroundMessage = remoteMessage => {
    console.log('📩 Background message received:', remoteMessage);

    const notificationData = parseNotificationData(remoteMessage);
    logNotificationEvent('received_background', notificationData);

    // Process background notification data
    // You can update local storage, trigger sync, etc.
  };

  // Handle notification that opened the app from background
  const handleNotificationOpenedApp = remoteMessage => {
    console.log(
      '📱 App opened from background by notification:',
      remoteMessage,
    );

    const notificationData = parseNotificationData(remoteMessage);
    logNotificationEvent('opened_from_background', notificationData);

    if (notificationData) {
      // Navigate to appropriate screen
      setTimeout(() => {
        handleNotificationAction(notificationData, navigation);
      }, 1000); // Delay to ensure navigation is ready
    }
  };

  // Handle notification that opened the app from quit state
  const handleInitialNotification = remoteMessage => {
    console.log(
      '🚀 App opened from quit state by notification:',
      remoteMessage,
    );

    const notificationData = parseNotificationData(remoteMessage);
    logNotificationEvent('opened_from_quit', notificationData);

    if (notificationData) {
      // Navigate to appropriate screen
      setTimeout(() => {
        handleNotificationAction(notificationData, navigation);
      }, 2000); // Longer delay for app initialization
    }
  };

  // Handle token refresh
  const handleTokenRefresh = token => {
    console.log('🔄 FCM Token refreshed:', token);

    // Send updated token to your backend
    // You can call your API here to update the user's device token
    sendTokenToBackend(token);
  };

  // Subscribe to default topics
  const subscribeToDefaultTopics = async () => {
    try {
      // Subscribe to general topics
      await firebaseNotificationService.subscribeToTopic('all_drivers');
      await firebaseNotificationService.subscribeToTopic('system_alerts');

      // You can add user-specific topic subscriptions here
      // based on user preferences or role
    } catch (error) {
      console.error('Error subscribing to topics:', error);
    }
  };

  // Send token to backend
  const sendTokenToBackend = async token => {
    try {
      // Implement your API call to send token to backend
      const result = await firebaseNotificationService.sendTokenToServer(
        token,
        'USER_ID',
      );
      if (result.success) {
        console.log('✅ Token sent to backend successfully');
      }
    } catch (error) {
      console.error('❌ Failed to send token to backend:', error);
    }
  };

  return null;
};

export default NotificationHandler;
