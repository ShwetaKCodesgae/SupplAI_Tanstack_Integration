import React from 'react';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import { AppStatusBar } from './AppStatusBar';

import { COLORS } from '../../Config';
import { useGetStatusBarHeight } from '../Hooks/useGetStatusBarHeight';
import { Loader } from './Loader';

export const RootView = ({
  loading = false,
  hideTop,
  children,
  statusBarBgColor,
  statusBarBarStyle,
  translucent,
  statusbarBackground,
}) => {
  const { statusBarHeight, getStatusBarHeight } = useGetStatusBarHeight();
  // const statusBarBarStyle = dark ? 'light-content' : 'dark-content';
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.SCREEN_BG }}>
      {/* backgroundColor={theme.backgroundColor} */}
      <AppStatusBar
        hidden={hideTop}
        barStyle={statusBarBarStyle}
        height={statusBarHeight}
        backgroundColor={statusBarBgColor}
        translucent={translucent}
        statusbarBackground={statusbarBackground}
      />
      <Loader visible={loading} />
      {children}
    </View>
  );
};

export const KeyboardHide = ({ children }) => (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
    <>{children}</>
  </TouchableWithoutFeedback>
);
