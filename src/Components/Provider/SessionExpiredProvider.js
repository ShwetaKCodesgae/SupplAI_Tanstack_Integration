// SessionExpiredProvider.js
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import ToastMessage from '../../Helpers/ToastMessage';
import { Navigation } from '../../Helpers';
import { useAuthActions } from '../../Redux/Hooks';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SessionExpiredProvider = ({ children }) => {
  const { logoutUser } = useAuthActions();
  const Auth = useSelector(state => state?.Auth);
  const homeError = useSelector(state => state?.Home?.message);
  const authError = useSelector(state => state?.Auth?.message);
  const accountError = useSelector(state => state?.Account?.message);
  const [loading, setLoading] = useState(false);
  const [hasLoggedOut, setHasLoggedOut] = useState(false);

  // Effect to detect token expiration
  useEffect(() => {
    const sessionExpiredErrors = [homeError, authError, accountError];
    const isSessionExpired = sessionExpiredErrors.some(
      error => error === 'Invalid or expired token',
    );

    // Reset loading if no session expired error
    if (!isSessionExpired && loading) {
      setLoading(false);
    }

    // Only trigger logout if:
    // 1. There's a session expired error
    // 2. We haven't already logged out
    // 3. User has a token (even if expired)
    if (isSessionExpired && !loading && !hasLoggedOut && Auth?.initialtoken) {
      console.log(
        'Session expired detected, calling logoutUser with token:',
        Auth?.initialtoken,
      );
      setLoading(true);
      logoutUser(Auth?.initialtoken);
    } else if (
      isSessionExpired &&
      !loading &&
      !hasLoggedOut &&
      !Auth?.initialtoken
    ) {
      // If session expired but no token, just cleanup directly
      console.log('Session expired but no token, cleaning up directly');
      setLoading(true);
      handleLogoutCleanup();
    }
  }, [
    homeError,
    authError,
    accountError,
    loading,
    hasLoggedOut,
    Auth?.initialtoken,
  ]);

  // Effect to handle cleanup after logout
  useEffect(() => {
    if (
      loading &&
      (Auth?.isUserLogout === true || Auth?.isUserLogout === false)
    ) {
      console.log(
        'Logout completed (success or failure), calling handleLogoutCleanup',
      );
      handleLogoutCleanup();
    }
  }, [Auth?.isUserLogout, loading]);

  // Effect to reset hasLoggedOut when user successfully logs in
  useEffect(() => {
    if (Auth?.isUserloggedIn === true && hasLoggedOut) {
      console.log('User successfully logged in, resetting hasLoggedOut');
      setHasLoggedOut(false);
    }
  }, [Auth?.isUserloggedIn, hasLoggedOut]);

  const handleLogoutCleanup = async () => {
    try {
      console.log('handleLogoutCleanup called');
      ToastMessage.error('Session expired. Please log in again.');
      await AsyncStorage.clear();
      console.log('AsyncStorage cleared, navigating to Login');
      setHasLoggedOut(true); // Mark that we've logged out

      // Use setTimeout to ensure navigation happens after state updates
      setTimeout(() => {
        Navigation.replace('Login');
      }, 100);
    } catch (error) {
      console.log('Error during logout cleanup:', error);
      ToastMessage.error('Something went wrong during logout.');
    } finally {
      setLoading(false);
    }
  };

  return children;
};

export default SessionExpiredProvider;
