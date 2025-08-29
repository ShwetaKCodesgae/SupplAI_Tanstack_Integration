// Example: How to use Firebase notifications in your components

import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useFirebaseNotifications } from '../src/Components/Hooks';
import firebaseNotificationService from '../src/services/FirebaseNotificationService';

const FirebaseNotificationExample = () => {
  // Example user object (replace with your actual user data)
  const currentUser = {
    id: 'user123',
    role: 'driver',
    preferences: {
      systemAlerts: true,
      bonusAlerts: true,
      emergencyAlerts: true,
    }
  };

  // Use the Firebase notifications hook
  const {
    isInitialized,
    fcmToken,
    permissionStatus,
    subscribedTopics,
    notificationCount,
    lastNotification,
    error,
    hasPermission,
    canRequestPermission,
    subscribeToTopic,
    unsubscribeFromTopic,
    requestPermissions,
    sendTokenToServer,
    showPermissionDialog,
    resetNotificationCount,
    clearError,
  } = useFirebaseNotifications(currentUser, {
    autoSubscribe: true,
    enableLogs: true,
  });

  // Example: Send token to your backend when user logs in
  useEffect(() => {
    if (fcmToken && currentUser.id) {
      handleSendTokenToServer();
    }
  }, [fcmToken, currentUser.id]);

  // Example: Handle notification count badge
  useEffect(() => {
    if (notificationCount > 0) {
      // Update app badge or navigation badge
      console.log(`You have ${notificationCount} new notifications`);
    }
  }, [notificationCount]);

  // Example: Handle specific notification actions
  useEffect(() => {
    if (lastNotification) {
      console.log('Last notification received:', lastNotification);
      // You can trigger specific actions based on notification data
    }
  }, [lastNotification]);

  const handleSendTokenToServer = async () => {
    try {
      const result = await sendTokenToServer(currentUser.id);
      if (result.success) {
        console.log('✅ Token sent to backend successfully');
      } else {
        console.error('❌ Failed to send token:', result.error);
      }
    } catch (error) {
      console.error('Error sending token:', error);
    }
  };

  const handleSubscribeToTopic = async (topic) => {
    try {
      const result = await subscribeToTopic(topic);
      if (result.success) {
        Alert.alert('Success', `Subscribed to ${topic}`);
      } else {
        Alert.alert('Error', `Failed to subscribe to ${topic}`);
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleUnsubscribeFromTopic = async (topic) => {
    try {
      const result = await unsubscribeFromTopic(topic);
      if (result.success) {
        Alert.alert('Success', `Unsubscribed from ${topic}`);
      } else {
        Alert.alert('Error', `Failed to unsubscribe from ${topic}`);
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleRequestPermissions = async () => {
    if (!hasPermission && canRequestPermission) {
      const result = await requestPermissions();
      if (result.hasPermission) {
        Alert.alert('Success', 'Notifications enabled successfully!');
      } else {
        Alert.alert('Error', 'Failed to enable notifications');
      }
    } else if (!canRequestPermission) {
      Alert.alert(
        'Permissions Required',
        'Please enable notifications in your device settings',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Settings', onPress: () => {/* Open device settings */} }
        ]
      );
    }
  };

  // Example: Test notification functionality
  const testNotificationFeatures = async () => {
    console.log('🧪 Testing notification features...');
    
    // Get current permission status
    const permissions = await firebaseNotificationService.getNotificationSettings();
    console.log('Permission status:', permissions);
    
    // Get current FCM token
    const token = await firebaseNotificationService.getFCMToken();
    console.log('Current FCM token:', token);
    
    // Subscribe to a test topic
    await firebaseNotificationService.subscribeToTopic('test_topic');
    
    // Test completed
    Alert.alert('Test Complete', 'Check console for results');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Firebase Notifications Demo</Text>
      
      {/* Status Information */}
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>
          Initialized: {isInitialized ? '✅' : '❌'}
        </Text>
        <Text style={styles.statusText}>
          Permission: {hasPermission ? '✅' : '❌'}
        </Text>
        <Text style={styles.statusText}>
          Token: {fcmToken ? '✅' : '❌'}
        </Text>
        <Text style={styles.statusText}>
          Notifications: {notificationCount}
        </Text>
        <Text style={styles.statusText}>
          Subscribed Topics: {subscribedTopics.length}
        </Text>
      </View>

      {/* Error Display */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
          <TouchableOpacity onPress={clearError} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Permission Actions */}
      {!hasPermission && (
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>
            Notifications are not enabled
          </Text>
          <TouchableOpacity 
            onPress={canRequestPermission ? handleRequestPermissions : showPermissionDialog}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Enable Notifications</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          onPress={() => handleSubscribeToTopic('bonus_alerts')}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Subscribe to Bonus Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => handleUnsubscribeFromTopic('bonus_alerts')}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Unsubscribe from Bonus Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={resetNotificationCount}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Reset Notification Count</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={testNotificationFeatures}
          style={[styles.button, styles.testButton]}
        >
          <Text style={styles.buttonText}>Test Features</Text>
        </TouchableOpacity>
      </View>

      {/* Subscribed Topics */}
      {subscribedTopics.length > 0 && (
        <View style={styles.topicsContainer}>
          <Text style={styles.topicsTitle}>Subscribed Topics:</Text>
          {subscribedTopics.map((topic, index) => (
            <Text key={index} style={styles.topicText}>• {topic}</Text>
          ))}
        </View>
      )}

      {/* Last Notification */}
      {lastNotification && (
        <View style={styles.lastNotificationContainer}>
          <Text style={styles.lastNotificationTitle}>Last Notification:</Text>
          <Text style={styles.lastNotificationText}>
            {lastNotification.notification?.title || 'No title'}
          </Text>
          <Text style={styles.lastNotificationText}>
            {lastNotification.notification?.body || 'No body'}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  statusContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  statusText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#666',
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: {
    color: '#c62828',
    flex: 1,
  },
  clearButton: {
    backgroundColor: '#c62828',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 12,
  },
  permissionContainer: {
    backgroundColor: '#fff3e0',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  permissionText: {
    color: '#e65100',
    marginBottom: 10,
    textAlign: 'center',
  },
  actionsContainer: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2196f3',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  testButton: {
    backgroundColor: '#ff9800',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  topicsContainer: {
    backgroundColor: '#e8f5e8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  topicsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2e7d32',
  },
  topicText: {
    color: '#388e3c',
    marginBottom: 5,
  },
  lastNotificationContainer: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 10,
  },
  lastNotificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1976d2',
  },
  lastNotificationText: {
    color: '#1565c0',
    marginBottom: 5,
  },
});

export default FirebaseNotificationExample;
