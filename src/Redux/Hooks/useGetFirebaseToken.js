import { useEffect } from 'react';
import { Alert, Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import ToastMessage from '../../Helpers/ToastMessage';

const useFCM = () => {
  useEffect(() => {
    registerAppWithFCM();
    backgroundNotificationListener();
    killNotificationListener();
    foregroundNotificationListener()
  }, []);

  const registerAppWithFCM = async () => {
    if (Platform.OS === 'ios') {
      await messaging().registerDeviceForRemoteMessages();
      await messaging().setAutoInitEnabled(true);
      console.log("Registered for remote messages on iOS");
    }
  };

  const requestNotificationPermission = async () => {
    let enabled = false;

    if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log("Notification permission granted on iOS");
        await getToken();
      } else {
        console.log('Notification permission denied on iOS');
      }
    } else {
      if (Platform.Version >= 33) {  // Android 13+ requires POST_NOTIFICATIONS permission
        const permission = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        if (permission === RESULTS.GRANTED) {
          await getToken();
          enabled = true;
        } else {
          const requestResult = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
          if (requestResult === RESULTS.GRANTED) {
            await getToken();
            enabled = true;
          } else {
            console.log('Notification permission denied on Android 13+');
          }
        }
      } else {
        // For Android versions below 13, no explicit permission is required
        await getToken();
        enabled = true;
        console.log("Notification permission not required for Android versions below 13.");
      }
    }

    return enabled; // Return whether permission was granted
  };

  const getToken = async () => {
    try {
      // Check if deviceToken is already stored
      let deviceToken = await AsyncStorage.getItem('deviceToken');
      console.log(deviceToken, "deviceTokenjkhgisu");
      if (deviceToken === null || deviceToken === undefined) {
        // Register for remote messages (iOS)
        let apnsToken = await messaging().getAPNSToken();
        console.log("APNs Token:", apnsToken);
        await messaging().setAPNSToken(apnsToken ?? '5d073293970bb6f3cf2291d9b08e630a');
        if (Platform.OS === 'ios') {
          await messaging().registerDeviceForRemoteMessages();
        }
        // Get FCM token
        const token = await messaging().getToken();
        await AsyncStorage.setItem('deviceToken', token);
        console.log("FCM Token:", token);
        global.deviceToken = token;
      } else {
        console.log("Using stored FCM Token:", deviceToken);
        global.deviceToken = deviceToken;
      }
    } catch (err) {
      console.error("Error getting FCM token", err);
    }
  };

  const backgroundNotificationListener = () => {
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log("Notification opened from background state", remoteMessage);
      if (remoteMessage) {
        handleNotificationNavigation(remoteMessage ?? {});
      }
    });
  };

  const killNotificationListener = () => {
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('Notification opened from killed state', remoteMessage);
          handleNotificationNavigation(remoteMessage);
        }
      });
  };
  const foregroundNotificationListener = () => {
    messaging().onMessage(remoteMessage => {
      console.log(remoteMessage, "foregroundNotification");
      if (remoteMessage) {
        ToastMessage.success(remoteMessage.notification.body
        );
      }
    });
  };

  const handleNotificationNavigation = async remoteMessage => {
    if (remoteMessage?.notification) {
      console.log('Navigating to infoDetails screen due to notification', remoteMessage);
      navigate('infoDetails');
    }
  };

  return { requestNotificationPermission }; // Expose the permission request function
};

export default useFCM;
