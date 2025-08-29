import React from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import SafeAreaComponent from '../Config/SafeAreaViewHOC';
import typography from '../Config/Typography';

import { COLORS, ICON, IMAGES, Matrics } from '../Config';

export const success = (
  text1 = '',
  visibilityTime = 5000,
  text2 = '',
  messageType = 'success',
  icon = IMAGES.SUCCESS,
  color = COLORS.SUCCESSTOAST,
) => {
  Toast.show({
    type: 'tomatoToast',
    text1: text1,
    text2: text2,
    props: {
      messageType: messageType,
      icon: icon,
      color: color,
    },
    visibilityTime: visibilityTime,
  });
};

export const info = (
  text1 = '',
  visibilityTime = 5000,
  text2 = '',
  messageType = 'info',
  icon = IMAGES.WARNING,
  color = COLORS.INFO,
) => {
  Toast.show({
    type: 'tomatoToast',
    text1: text1,
    text2: text2,
    props: {
      messageType: messageType,
      icon: icon,
      color: color,
    },
    visibilityTime: visibilityTime,
  });
};

export const error = (
  text1 = '',
  visibilityTime = 5000,
  text2 = '',
  messageType = 'warning',
  icon = IMAGES.WARNING,
  color = COLORS.TOMATO,
) => {
  Toast.show({
    type: 'tomatoToast',
    text1: text1,
    text2: text2,
    props: {
      messageType: messageType,
      icon: icon,
      color: color,
    },
    visibilityTime: visibilityTime,
  });
};

export const toastConfig = {
  success: props => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: COLORS.PURPLE }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 15,
        fontWeight: '400',
        color: COLORS.CARD_BACKGROUND,
      }}
    />
  ),

  error: props => (
    <ErrorToast
      {...props}
      text1Style={{
        fontSize: 17,
      }}
      text2Style={{
        fontSize: 15,
      }}
    />
  ),
  /*
  Or create a completely new type - `tomatoToast`,
  building the layout from scratch.

  I can consume any custom `props` I want.
  They will be passed when calling the `show` method (see below)
*/
  tomatoToast: ({ text1, text2, props }) => {
    var messageType = props.messageType;
    var icon = props.icon;
    var color = props.color;
    return (
      <SafeAreaComponent
        style={[STYLE.safeareaView, { backgroundColor: color }]}
      >
        <View style={STYLE.root}>
          <Image source={icon} style={STYLE.image} />
          <View>
            {/* <Text style={STYLE.text11}>{messageType}</Text> */}
            <Text style={STYLE.text1}>{text1}</Text>
          </View>
        </View>
      </SafeAreaComponent>
    );
  },
};

export default {
  success,
  info,
  error,
};
const STYLE = StyleSheet.create({
  safeareaView: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.CARD_BACKGROUND,
    justifyContent: 'center',
    paddingBottom: 0,
  },
  root: {
    paddingBottom: Platform.OS == 'android' ? Matrics.ms(15) : Matrics.ms(10),
    paddingTop: Platform.OS == 'android' ? Matrics.ms(15) : Matrics.ms(5),
    paddingLeft: Matrics.ms(5),
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingRight: Matrics.ms(40),
  },
  text11: {
    // fontFamily: typography.fontFamily.GoogleSans.Bold,
    fontSize: typography.fontSizes.fs15,
    letterSpacing: 0,
    textTransform: 'capitalize',
    lineHeight: Matrics.ms(20),
    color: COLORS.CARD_BACKGROUND,
  },
  text1: {
    // fontFamily: typography.fontFamily.GoogleSans.Medium,
    fontSize: typography.fontSizes.fs12,
    lineHeight: Matrics.ms(16),
    paddingRight: Matrics.ms(10),
    // letterSpacing: 0.3,
    color: COLORS.CARD_BACKGROUND,
  },
  image: {
    width: Matrics.ms(30),
    height: Matrics.ms(30),
    marginRight: Matrics.ms(10),
    tintColor: COLORS.CARD_BACKGROUND,
  },
});
