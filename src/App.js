import 'react-native-gesture-handler';
import { LogBox, Platform, StatusBar, UIManager } from 'react-native';
import Routes from './Routes';
import { Persistor, Store } from './Redux/Store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { AlertComponent } from './Helpers';
import Toast from 'react-native-toast-message';
import ToastMessage, { toastConfig } from './Helpers/ToastMessage';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@react-navigation/native';
import SessionExpiredProvider from './Components/Provider/SessionExpiredProvider';
import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid } from 'react-native';
import { useEffect } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import useTimerStore from './stores/timerStore';
import backgroundTimerService from './services/BackgroundTimerService';
function App() {
  LogBox.ignoreAllLogs();
  // useFCM();

  // Initialize timer services on app start
  useEffect(() => {
    const initializeTimerServices = async () => {
      console.log('🚀 Initializing timer services...');

      try {
        // Initialize background timer service with error handling
        backgroundTimerService.init();

        // Small delay to ensure service is ready
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Load any persisted timer
        let data = await useTimerStore.getState().loadPersistedTimer();

        console.log('✅ Timer services initialized', data);
      } catch (error) {
        console.error('❌ Failed to initialize timer services:', error);
        // Continue app startup even if timer services fail
        console.log('⚠️ App continuing without full timer functionality');
      }
    };

    // Use setTimeout to ensure app components are mounted first
    const initTimer = setTimeout(() => {
      initializeTimerServices();
    }, 2000);

    // Cleanup on app unmount
    return () => {
      clearTimeout(initTimer);
      try {
        backgroundTimerService.destroy();
      } catch (error) {
        console.warn('⚠️ Error destroying background service:', error);
      }
    };
  }, []);
  /**
   * Animation configuration for Android
   */
  if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }
  const queryClient = new QueryClient();

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <Provider store={Store}>
          <SessionExpiredProvider>
            <QueryClientProvider client={queryClient}>
              <StatusBar barStyle={'dark-content'} />
              <PersistGate persistor={Persistor}>
                <Routes />
                <AlertComponent />
              </PersistGate>
              <Toast
                config={toastConfig}
                position="top"
                topOffset={0}
                autoHide={true}
              />
            </QueryClientProvider>
          </SessionExpiredProvider>
        </Provider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

export default App;
