import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// --- Screens ---
import Home from './Screens/Dashboard/Home';
import Profile from './Screens/Profile/Profile';
import Trips from './Screens/Trips/Trips';
import Wallet from './Screens/Wallet/Wallet';
import Login from './Screens/Auth/Login';
import Splash from './Screens/Auth/Splash';
import Register from './Screens/Auth/Register';
import { CONST } from './Config';
import Verification from './Screens/Auth/Verification';
import SetPin from './Screens/Auth/SetPin';
import ForgotPassword from './Screens/Auth/ForgotPassword';
import ResetPassword from './Screens/Auth/ResetPassword';
import Tabbar from './Components/Common/Tabbar';
import ViewRouteDetails from './Screens/Dashboard/ViewRouteDetails';
import TripSummary from './Screens/Dashboard/TripSummary';
import LoadDetails from './Screens/Dashboard/LoadDetails';
// import { CONST } from './Config';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const navigationRef = React.createRef();
const routeNameRef = React.createRef(); // <-- Added

import NotificationHandler from './Helpers/NotificationHandler';
// Export navigationRef for use in Navigation helper
export { navigationRef };

const TabMenu = ({ route }) => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={props => <Tabbar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={Home} initialParams={route?.params} />
      <Tab.Screen name="Wallet" component={Wallet} />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="Trips" component={Trips} />
    </Tab.Navigator>
  );
};

const Routes = () => {
  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() =>
        (routeNameRef.current = navigationRef.current.getCurrentRoute().name)
      }
      onStateChange={() => {
        const previousRouteName = routeNameRef.current;
        const currentRouteName = navigationRef.current.getCurrentRoute().name;
        if (previousRouteName !== currentRouteName) {
          global.currentRouteName = currentRouteName;
          global.previousRouteName = previousRouteName;
        }
      }}
    >
      <NotificationHandler />
      <Stack.Navigator
        initialRouteName={CONST.ROUTES.SPLASH}
        screenOptions={{
          headerShadowVisible: false,
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          name={CONST.ROUTES.SPLASH}
          options={{ headerShown: false, statusBarStyle: 'light' }}
          component={Splash}
        />
        <Stack.Screen
          name={CONST.ROUTES.LOGIN}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={Login}
        />
        <Stack.Screen
          name={CONST.ROUTES.REGISTER}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={Register}
        />
        <Stack.Screen
          name={CONST.ROUTES.VERIFICATION}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={Verification}
        />
        <Stack.Screen
          name={CONST.ROUTES.SETPIN}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={SetPin}
        />
        <Stack.Screen
          name={CONST.ROUTES.FORGOTPASSWORD}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={ForgotPassword}
        />
        <Stack.Screen
          name={CONST.ROUTES.RESETPASSWORD}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={ResetPassword}
        />
        <Stack.Screen
          name={CONST.ROUTES.LOADDETAILS}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={LoadDetails}
        />
        <Stack.Screen
          name={CONST.ROUTES.VIEWROUTEDETAILS}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={ViewRouteDetails}
        />
        <Stack.Screen
          name={CONST.ROUTES.TRIPSUMMARY}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={TripSummary}
        />

        <Stack.Screen
          name={'Dashboard'}
          options={{ headerShown: false, statusBarStyle: 'dark' }}
          component={TabMenu}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
