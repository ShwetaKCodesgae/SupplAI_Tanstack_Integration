import messaging from '@react-native-firebase/messaging';
import { Platform, PermissionsAndroid, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

class FirebaseNotificationService {
  constructor() {
    this.messageListener = null;
    this.backgroundMessageHandler = null;
  }

  // Initialize Firebase messaging
  async initialize() {
    try {
      // Request permission for notifications
      await this.requestUserPermission();
      
      // Get FCM token
      const token = await this.getFCMToken();
      console.log('FCM Token:', token);
      
      // Setup message handlers
      this.setupMessageHandlers();
      
      // Setup background message handler
      this.setupBackgroundMessageHandler();
      
      return { success: true, token };
    } catch (error) {
      console.error('Firebase initialization error:', error);
      return { success: false, error: error.message };
    }
  }

  // Request notification permissions
  async requestUserPermission() {
    if (Platform.OS === 'android') {
      if (Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          throw new Error('Notification permission denied');
        }
      }
    } else {
      // iOS permission request
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (!enabled) {
        throw new Error('Notification permission denied');
      }
    }
  }

  // Get FCM token
  async getFCMToken() {
    try {
      let fcmToken = await AsyncStorage.getItem('fcmToken');
      
      if (!fcmToken) {
        fcmToken = await messaging().getToken();
        if (fcmToken) {
          await AsyncStorage.setItem('fcmToken', fcmToken);
        }
      }
      
      return fcmToken;
    } catch (error) {
      console.error('Error getting FCM token:', error);
      throw error;
    }
  }

  // Setup foreground message handlers
  setupMessageHandlers() {
    // Listen to whether the token changes
    messaging().onTokenRefresh(token => {
      console.log('FCM Token refreshed:', token);
      AsyncStorage.setItem('fcmToken', token);
      // You can send this token to your backend to update user's device token
      this.onTokenRefresh?.(token);
    });

    // Handle foreground messages
    this.messageListener = messaging().onMessage(async remoteMessage => {
      console.log('📩 Foreground message received:', remoteMessage);
      this.onForegroundMessage?.(remoteMessage);
    });

    // Handle notification opened app from background
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('📱 App opened from background by notification:', remoteMessage);
      this.onNotificationOpenedApp?.(remoteMessage);
    });

    // Check if app was opened from a notification when app was completely closed
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('🚀 App opened from quit state by notification:', remoteMessage);
          this.onInitialNotification?.(remoteMessage);
        }
      });
  }

  // Setup background message handler
  setupBackgroundMessageHandler() {
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('📩 Background message received:', remoteMessage);
      // Handle background messages here
      this.onBackgroundMessage?.(remoteMessage);
    });
  }

  // Subscribe to a topic
  async subscribeToTopic(topic) {
    try {
      await messaging().subscribeToTopic(topic);
      console.log(`✅ Subscribed to topic: ${topic}`);
      return { success: true };
    } catch (error) {
      console.error(`❌ Failed to subscribe to topic ${topic}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Unsubscribe from a topic
  async unsubscribeFromTopic(topic) {
    try {
      await messaging().unsubscribeFromTopic(topic);
      console.log(`✅ Unsubscribed from topic: ${topic}`);
      return { success: true };
    } catch (error) {
      console.error(`❌ Failed to unsubscribe from topic ${topic}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Delete FCM token
  async deleteToken() {
    try {
      await messaging().deleteToken();
      await AsyncStorage.removeItem('fcmToken');
      console.log('✅ FCM token deleted');
      return { success: true };
    } catch (error) {
      console.error('❌ Failed to delete FCM token:', error);
      return { success: false, error: error.message };
    }
  }

  // Get notification settings
  async getNotificationSettings() {
    try {
      const settings = await messaging().hasPermission();
      return {
        hasPermission: settings === messaging.AuthorizationStatus.AUTHORIZED,
        authorizationStatus: settings,
      };
    } catch (error) {
      console.error('Error getting notification settings:', error);
      return { hasPermission: false, error: error.message };
    }
  }

  // Send token to server
  async sendTokenToServer(token, userId) {
    try {
      // Implement your API call to send token to backend
      // Example:
      // const response = await fetch('YOUR_API_ENDPOINT/fcm-token', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     token,
      //     userId,
      //     platform: Platform.OS,
      //   }),
      // });
      // return response.json();
      
      console.log('Token should be sent to server:', { token, userId, platform: Platform.OS });
      return { success: true };
    } catch (error) {
      console.error('Error sending token to server:', error);
      return { success: false, error: error.message };
    }
  }

  // Set event handlers
  setEventHandlers({
    onForegroundMessage,
    onBackgroundMessage,
    onNotificationOpenedApp,
    onInitialNotification,
    onTokenRefresh,
  }) {
    this.onForegroundMessage = onForegroundMessage;
    this.onBackgroundMessage = onBackgroundMessage;
    this.onNotificationOpenedApp = onNotificationOpenedApp;
    this.onInitialNotification = onInitialNotification;
    this.onTokenRefresh = onTokenRefresh;
  }

  // Cleanup
  cleanup() {
    if (this.messageListener) {
      this.messageListener();
      this.messageListener = null;
    }
  }

  // Show notification (for foreground notifications)
  showLocalNotification(title, body, data = {}) {
    // You can use react-native-push-notification or any other local notification library
    // This is a placeholder for local notification display
    Alert.alert(title, body);
  }
}

// Create singleton instance
const firebaseNotificationService = new FirebaseNotificationService();

export default firebaseNotificationService;
