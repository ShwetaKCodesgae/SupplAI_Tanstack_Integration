import messaging from '@react-native-firebase/messaging';
import { Platform } from 'react-native';

// Firebase notification types
export const NOTIFICATION_TYPES = {
  TRIP_UPDATE: 'trip_update',
  DELIVERY_STATUS: 'delivery_status',
  SYSTEM_ALERT: 'system_alert',
  BONUS_NOTIFICATION: 'bonus_notification',
  ROUTE_CHANGE: 'route_change',
  EMERGENCY: 'emergency',
};

// Notification priorities
export const NOTIFICATION_PRIORITY = {
  HIGH: 'high',
  NORMAL: 'normal',
  LOW: 'low',
};

// Topic names for different notification categories
export const TOPICS = {
  ALL_DRIVERS: 'all_drivers',
  TRIP_UPDATES: 'trip_updates',
  SYSTEM_ALERTS: 'system_alerts',
  BONUS_ALERTS: 'bonus_alerts',
  EMERGENCY_ALERTS: 'emergency_alerts',
};

/**
 * Parse notification data from Firebase message
 * @param {Object} remoteMessage - Firebase remote message
 * @returns {Object} Parsed notification data
 */
export const parseNotificationData = (remoteMessage) => {
  if (!remoteMessage) return null;

  const { notification, data } = remoteMessage;
  
  return {
    id: data?.id || remoteMessage.messageId,
    title: notification?.title || data?.title,
    body: notification?.body || data?.body,
    type: data?.type || NOTIFICATION_TYPES.SYSTEM_ALERT,
    priority: data?.priority || NOTIFICATION_PRIORITY.NORMAL,
    imageUrl: notification?.imageUrl || data?.imageUrl,
    clickAction: data?.click_action || data?.clickAction,
    timestamp: Date.now(),
    platform: Platform.OS,
    rawData: data,
    sound: notification?.sound || 'default',
    badge: notification?.badge,
  };
};

/**
 * Create notification payload for sending to Firebase
 * @param {Object} params - Notification parameters
 * @returns {Object} Firebase notification payload
 */
export const createNotificationPayload = ({
  title,
  body,
  type = NOTIFICATION_TYPES.SYSTEM_ALERT,
  priority = NOTIFICATION_PRIORITY.NORMAL,
  data = {},
  imageUrl,
  sound = 'default',
  clickAction,
  topic,
  tokens,
}) => {
  const payload = {
    notification: {
      title,
      body,
      sound,
    },
    data: {
      type,
      priority,
      ...data,
    },
  };

  // Add image if provided
  if (imageUrl) {
    payload.notification.imageUrl = imageUrl;
  }

  // Add click action if provided
  if (clickAction) {
    payload.data.click_action = clickAction;
  }

  // Android-specific options
  payload.android = {
    priority: priority === NOTIFICATION_PRIORITY.HIGH ? 'high' : 'normal',
    notification: {
      channelId: 'default',
      sound: sound,
      priority: priority === NOTIFICATION_PRIORITY.HIGH ? 'high' : 'normal',
      defaultSound: true,
      defaultVibratePattern: true,
      defaultLightSettings: true,
    },
  };

  // iOS-specific options
  payload.apns = {
    payload: {
      aps: {
        sound: sound,
        badge: 1,
        alert: {
          title,
          body,
        },
      },
    },
  };

  // Set target (topic or specific tokens)
  if (topic) {
    payload.topic = topic;
  } else if (tokens && tokens.length > 0) {
    payload.tokens = tokens;
  }

  return payload;
};

/**
 * Get topic name based on user role and preferences
 * @param {Object} user - User object
 * @returns {Array} Array of topics to subscribe to
 */
export const getUserTopics = (user) => {
  const topics = [TOPICS.ALL_DRIVERS];

  // Add role-based topics
  if (user?.role === 'driver') {
    topics.push(TOPICS.TRIP_UPDATES);
  }

  // Add preference-based topics
  if (user?.preferences?.systemAlerts) {
    topics.push(TOPICS.SYSTEM_ALERTS);
  }

  if (user?.preferences?.bonusAlerts) {
    topics.push(TOPICS.BONUS_ALERTS);
  }

  if (user?.preferences?.emergencyAlerts !== false) {
    topics.push(TOPICS.EMERGENCY_ALERTS);
  }

  return topics;
};

/**
 * Handle notification action based on type
 * @param {Object} notificationData - Parsed notification data
 * @param {Object} navigation - React Navigation object
 */
export const handleNotificationAction = (notificationData, navigation) => {
  if (!notificationData || !navigation) return;

  const { type, clickAction, rawData } = notificationData;

  // Handle custom click actions first
  if (clickAction) {
    try {
      const action = JSON.parse(clickAction);
      if (action.screen) {
        navigation.navigate(action.screen, action.params);
        return;
      }
    } catch (error) {
      console.error('Error parsing click action:', error);
    }
  }

  // Handle default actions based on notification type
  switch (type) {
    case NOTIFICATION_TYPES.TRIP_UPDATE:
      if (rawData?.tripId) {
        navigation.navigate('TripDetails', { tripId: rawData.tripId });
      } else {
        navigation.navigate('Trips');
      }
      break;

    case NOTIFICATION_TYPES.DELIVERY_STATUS:
      if (rawData?.deliveryId) {
        navigation.navigate('LoadDetails', { loadId: rawData.deliveryId });
      } else {
        navigation.navigate('Dashboard');
      }
      break;

    case NOTIFICATION_TYPES.BONUS_NOTIFICATION:
      navigation.navigate('Wallet');
      break;

    case NOTIFICATION_TYPES.ROUTE_CHANGE:
      if (rawData?.routeId) {
        navigation.navigate('ViewRouteDetails', { routeId: rawData.routeId });
      }
      break;

    case NOTIFICATION_TYPES.EMERGENCY:
      // Handle emergency notifications
      navigation.navigate('Dashboard');
      break;

    case NOTIFICATION_TYPES.SYSTEM_ALERT:
    default:
      navigation.navigate('Dashboard');
      break;
  }
};

/**
 * Log notification event for analytics
 * @param {string} event - Event name
 * @param {Object} data - Event data
 */
export const logNotificationEvent = (event, data = {}) => {
  console.log(`📊 Notification Event: ${event}`, data);
  
  // You can integrate with your analytics service here
  // Example: Firebase Analytics, Crashlytics, etc.
  // analytics().logEvent(`notification_${event}`, data);
};

/**
 * Schedule local notification
 * @param {Object} params - Notification parameters
 */
export const scheduleLocalNotification = ({
  title,
  body,
  date,
  data = {},
  sound = 'default',
  repeatType = 'time',
}) => {
  // You can use react-native-push-notification or @react-native-community/push-notification-ios
  // This is a placeholder for local notification scheduling
  console.log('Scheduling local notification:', {
    title,
    body,
    date,
    data,
    sound,
    repeatType,
  });
};

/**
 * Clear all notifications
 */
export const clearAllNotifications = () => {
  // Implementation depends on the notification library you're using
  console.log('Clearing all notifications');
};

/**
 * Get notification permission status
 * @returns {Promise<Object>} Permission status
 */
export const getNotificationPermissionStatus = async () => {
  try {
    const authStatus = await messaging().hasPermission();
    return {
      hasPermission: authStatus === messaging.AuthorizationStatus.AUTHORIZED,
      status: authStatus,
      canRequestPermission: authStatus === messaging.AuthorizationStatus.NOT_DETERMINED,
    };
  } catch (error) {
    console.error('Error getting notification permission status:', error);
    return {
      hasPermission: false,
      status: null,
      canRequestPermission: false,
      error: error.message,
    };
  }
};

export default {
  NOTIFICATION_TYPES,
  NOTIFICATION_PRIORITY,
  TOPICS,
  parseNotificationData,
  createNotificationPayload,
  getUserTopics,
  handleNotificationAction,
  logNotificationEvent,
  scheduleLocalNotification,
  clearAllNotifications,
  getNotificationPermissionStatus,
};
