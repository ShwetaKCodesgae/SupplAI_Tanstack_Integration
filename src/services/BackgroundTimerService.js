import PushNotification from 'react-native-push-notification';
// import PushNotificationIOS from '@react-native-community/push-notification-ios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, AppState } from 'react-native';

const BACKGROUND_TIMER_KEY = '@SupplAI_BackgroundTimer';
const NOTIFICATION_CHANNEL_ID = 'supplai_timer_channel';

class BackgroundTimerService {
  constructor() {
    this.backgroundInterval = null;
    this.notificationId = 1001;
    this.isInitialized = false;
    this.appStateSubscription = null;
    this.lastUpdateTime = null;
    this.notificationsEnabled = false;
  }

  // Initialize the background service
  init() {
    if (this.isInitialized) return;

    console.log('🚀 Initializing BackgroundTimerService...');

    try {
      // Initialize push notifications
      this.initializePushNotifications();

      // Create notification channel for Android
      this.createNotificationChannel();

      // Monitor app state changes
      this.appStateSubscription = AppState.addEventListener(
        'change',
        this.handleAppStateChange,
      );

      this.isInitialized = true;
      console.log('✅ BackgroundTimerService initialized');
    } catch (error) {
      console.error('❌ Error initializing BackgroundTimerService:', error);
      // Don't prevent app from starting - continue without notifications
      this.isInitialized = true;
    }
  }

  // Initialize push notifications
  initializePushNotifications() {
    try {
      PushNotification.configure({
        // (optional) Called when Token is generated (iOS and Android)
        onRegister: function (token) {
          console.log('📱 Push notification token:', token);
        },

        // (required) Called when a remote is received or opened, or local notification is opened
        onNotification: function (notification) {
          console.log('📲 Push notification received:', notification);

          // Handle notification actions
          if (notification.action === 'stop') {
            // Handle stop timer action
            console.log('⏹️ Stop timer action from notification');
          }

          // (required) Called when a remote is received or opened, or local notification is opened
          if (Platform.OS === 'ios') {
            // notification.finish(PushNotificationIOS.FetchResult.NoData);
          }
        },

        // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
        onAction: function (notification) {
          console.log('🎬 Notification action:', notification.action);
        },

        // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
        onRegistrationError: function (err) {
          console.error(
            '❌ Push notification registration error:',
            err.message,
            err,
          );
        },

        // IOS ONLY (optional): default: all - Permissions to register.
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },

        // Should the initial notification be popped automatically
        // default: true
        popInitialNotification: true,

        // (optional) default: true
        // - Specified if permissions (ios) and token (android and ios) will requested or not,
        // - if not, you must call PushNotificationsHandler.requestPermissions() later
        requestPermissions: Platform.OS === 'ios',
      });

      console.log('✅ Push notifications configured successfully');
    } catch (error) {
      console.error('❌ Error configuring push notifications:', error);
      // Don't throw - let the app continue without notifications
    }
  }

  // Create notification channel for Android
  createNotificationChannel() {
    if (Platform.OS === 'android') {
      PushNotification.createChannel(
        {
          channelId: NOTIFICATION_CHANNEL_ID,
          channelName: 'SupplAI Timer',
          channelDescription: 'Persistent timer notifications',
          playSound: false,
          soundName: 'default',
          importance: 4, // HIGH
          vibrate: false,
        },
        created => console.log(`📱 Notification channel created: ${created}`),
      );
    }
  }

  // Handle app state changes (background/foreground)
  handleAppStateChange = nextAppState => {
    console.log('📱 App state changed:', nextAppState);

    if (nextAppState === 'background') {
      this.onAppBackground();
    } else if (nextAppState === 'active') {
      this.onAppForeground();
    }
  };

  // Called when app goes to background
  onAppBackground = async () => {
    console.log(
      '📤 App going to background, starting background timer service...',
    );

    try {
      const timerState = await this.getActiveTimer();

      if (timerState && timerState.isActive) {
        console.log('⏱️ Active timer found, starting background service...');
        await this.startBackgroundService(timerState);
        this.showPersistentNotification(timerState);
      }
    } catch (error) {
      console.error('❌ Error starting background service:', error);
    }
  };

  // Called when app comes to foreground
  onAppForeground = async () => {
    console.log('📱 App coming to foreground, stopping background service...');

    try {
      await this.stopBackgroundService();
      this.clearNotifications();
    } catch (error) {
      console.error('❌ Error stopping background service:', error);
    }
  };

  // Start background service using native timers
  startBackgroundService = async timerState => {
    if (this.backgroundInterval) {
      console.log('⚠️ Background interval already running');
      return;
    }

    // Use native setInterval for background updates
    this.backgroundInterval = setInterval(() => {
      console.log('🔄 Background timer tick');
      this.updateBackgroundTimer(timerState);
    }, 30000); // Update every 30 seconds to save battery

    // Also update immediately
    this.updateBackgroundTimer(timerState);

    console.log('🚀 Background timer service started');
  };

  // Stop background service
  stopBackgroundService = async () => {
    if (this.backgroundInterval) {
      clearInterval(this.backgroundInterval);
      this.backgroundInterval = null;
      console.log('⏹️ Background timer service stopped');
    }
  };

  // Update timer in background
  updateBackgroundTimer = async timerState => {
    try {
      if (!timerState.startTime) return;

      const currentTime = Date.now();
      const startTime = new Date(timerState.startTime).getTime();
      const elapsedSeconds = Math.floor((currentTime - startTime) / 1000);

      // Update stored timer state
      const updatedState = {
        ...timerState,
        elapsedSeconds,
        lastUpdated: new Date().toISOString(),
      };

      await AsyncStorage.setItem(
        '@SupplAI_ActiveTimer',
        JSON.stringify(updatedState),
      );

      // Update notification
      this.updateNotification(updatedState);

      console.log(
        `⏱️ Background timer updated: ${this.formatElapsedTime(
          elapsedSeconds,
        )}`,
      );
    } catch (error) {
      console.error('❌ Error updating background timer:', error);
    }
  };

  // Show persistent notification
  showPersistentNotification = timerState => {
    try {
      const timeStr = this.formatElapsedTime(timerState.elapsedSeconds || 0);
      const categoryIcon = this.getCategoryIcon(timerState.category);

      const notification = {
        id: this.notificationId,
        channelId: NOTIFICATION_CHANNEL_ID,
        title: `${categoryIcon} ${timerState.category.toUpperCase()} Timer`,
        message: `Running: ${timeStr}`,
        playSound: false,
        vibrate: false,
        ongoing: true,
        autoCancel: false,
        importance: 'high',
        priority: 'high',
        actions: ['["Stop Timer", "stop"]'],
        invokeApp: true,
      };

      PushNotification.localNotification(notification);
      console.log('📲 Persistent notification shown:', notification.title);
    } catch (error) {
      console.warn(
        '⚠️ Error showing notification (this is usually safe to ignore):',
        error.message,
      );
    }
  };

  // Update notification with current time
  updateNotification = timerState => {
    try {
      const timeStr = this.formatElapsedTime(timerState.elapsedSeconds || 0);
      const categoryIcon = this.getCategoryIcon(timerState.category);

      PushNotification.localNotification({
        id: this.notificationId,
        channelId: NOTIFICATION_CHANNEL_ID,
        title: `${categoryIcon} ${timerState.category.toUpperCase()} Timer`,
        message: `Running: ${timeStr}`,
        playSound: false,
        vibrate: false,
        ongoing: true,
        autoCancel: false,
        importance: 'high',
        priority: 'high',
        actions: ['["Stop Timer", "stop"]'],
        invokeApp: true,
      });
    } catch (error) {
      console.warn(
        '⚠️ Error updating notification (this is usually safe to ignore):',
        error.message,
      );
    }
  };

  // Clear all notifications
  clearNotifications = () => {
    try {
      // Try multiple methods to ensure notification is cleared
      if (PushNotification.cancelLocalNotification) {
        PushNotification.cancelLocalNotification(this.notificationId);
      }

      if (PushNotification.cancelAllLocalNotifications) {
        PushNotification.cancelAllLocalNotifications();
      }

      console.log('🗑️ Notifications cleared');
    } catch (error) {
      console.warn(
        '⚠️ Error clearing notifications (this is usually safe to ignore):',
        error.message,
      );
    }
  };

  // Get active timer from storage
  getActiveTimer = async () => {
    try {
      const timerData = await AsyncStorage.getItem('@SupplAI_ActiveTimer');
      return timerData ? JSON.parse(timerData) : null;
    } catch (error) {
      console.error('❌ Error getting active timer:', error);
      return null;
    }
  };

  // Format elapsed time
  formatElapsedTime = seconds => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get category icon
  getCategoryIcon = category => {
    const icons = {
      fuel: '⛽',
      sleep: '😴',
      food: '🍽️',
      other: '⏸️',
    };
    return icons[category] || '⏱️';
  };

  // Clean up
  destroy = () => {
    this.stopBackgroundService();
    this.clearNotifications();

    if (this.appStateSubscription) {
      this.appStateSubscription.remove();
    }

    this.isInitialized = false;
    console.log('🗑️ BackgroundTimerService destroyed');
  };

  // Public method to manually start background service (for testing)
  startManualBackgroundService = async () => {
    const timerState = await this.getActiveTimer();
    if (timerState && timerState.isActive) {
      await this.startBackgroundService(timerState);
      this.showPersistentNotification(timerState);
    }
  };

  // Public method to manually stop background service
  stopManualBackgroundService = async () => {
    await this.stopBackgroundService();
    this.clearNotifications();
  };
}

// Create singleton instance
const backgroundTimerService = new BackgroundTimerService();

export default backgroundTimerService;
