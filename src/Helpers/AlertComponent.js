// --------------- LIBRARIES ---------------
import React from 'react';
import { StatusBar } from 'react-native';
import DropdownAlert from 'react-native-dropdownalert';

// --------------- ASSETS ---------------
import {  COLORS, Matrics, Typography } from '../Config';

// --------------- COMPONENT ---------------
export const AlertComponent = ({ }) => {

  return (
    <>
      <DropdownAlert
        ref={(ref) => (global._dropdownAlert = ref)}
        closeInterval={3000}
        translucent={true}
        inactiveStatusBarStyle='light-content'
        // activeStatusBarStyle='light-content'
        // inactiveStatusBarStyle='dark-content'
        // inactiveStatusBarBackgroundColor={COLORS.MATEBLACK}
        titleStyle={{
          fontSize: Typography.fontSizes.fs13,
          // fontFamily: Typography.fontFamily.NunitoSans.SemiBold,
          color: COLORS.WHITE,
        }}
        messageStyle={{
          fontSize: Typography.fontSizes.fs13,
          // fontFamily: Typography.fontFamily.NunitoSans.Regular,
          color: COLORS.WHITE,
        }}
        onClose={() => {
          setTimeout(() => {
            StatusBar.setBarStyle('dark-content')
            StatusBar.setBackgroundColor('transparent')
          }, 350);
        }}
      />
    </>

  );
};
