import React, { useEffect, useState } from 'react';
import {
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Keyboard,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, Typography,  Matrics, CONST, IMAGES } from '../../Config';

const Tabbar = ({ state, descriptors, navigation }) => {
  const [showTab, setShowTab] = useState(true);

  useEffect(() => {
    let keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      _keyboardDidShow,
    );
    let keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      _keyboardDidHide,
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const _keyboardDidShow = () => {
    setShowTab(false);
  };

  const _keyboardDidHide = () => {
    setShowTab(true);
  };

  const onPress = route => {
    navigation.navigate(route.name);
  };

  const screenOptions = (label, focused) => {
    let iconName;
    switch (label) {
      case CONST.ROUTES.DASHBOARD:
        iconName = IMAGES.HOME;
        break;
      case CONST.ROUTES.WALLET:
        iconName =  IMAGES.WALLET;
        break;
      case CONST.ROUTES.PROFILE:
        iconName =  IMAGES.PROFILE;
        break;
      case CONST.ROUTES.TRIPS:
        iconName =  IMAGES.TRIPS;
        break;
      default:
        break;
    }
    return (
      <>
        <Image
          source={iconName}
          style={STYLE.tabImageStyles}
          resizeMode="contain"
          tintColor={focused ? COLORS.CARD_BACKGROUND : COLORS.GRAY}
        />
        <Text
          style={[
            STYLE.lable,
            {
              color: focused ? COLORS.CARD_BACKGROUND : COLORS.GRAY,
            },
          ]}>
          {label}
        </Text>
      </>
    );
  };
  const { bottom } = useSafeAreaInsets();
  if (!showTab) return null;
  return (
    <SafeAreaView style={STYLE.tabRoot}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;
        const isFocused = state.index === index;
        return (
          <TouchableOpacity
            key={index}
            accessibilityLabel={route.Redirect}
            activeOpacity={0.9}
            onPress={() => onPress(route, isFocused)}
            onLongPress={() => onPress(route, isFocused)}
            style={[
              STYLE.container,
              { marginBottom: bottom  },
            ]}>
            {screenOptions(label, isFocused)}
          </TouchableOpacity>
        );
      })}
    </SafeAreaView>
  );
};

export default React.memo(Tabbar);

const STYLE = StyleSheet.create({
  tabRoot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.TABBAR,
    borderTopLeftRadius: Matrics.ms(22),
    borderTopRightRadius: Matrics.ms(22),
    // backgroundColor: 'red',
    shadowColor: COLORS.BLACK,
    // height: Matrics.s(70),
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5.19,
    elevation: 8,
  },
  lable: {
    fontSize: Typography.fontSizes.fs10,
    fontFamily: Typography.fontFamily.NunitoSans.Bold,
    letterSpacing: 0.2,
    marginTop: Matrics.ms(4),
  },
  container: {
    flex: 1,
    height: Matrics.ms(60),
    paddingTop: Matrics.ms(20),
    borderTopLeftRadius: Matrics.ms(30),
    // backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabImageStyles: {
    marginTop: Matrics.ms(1),
    height: Matrics.ms(24),
    width: Matrics.ms(24),
    resizeMode:'contain'
  },
  activeTabIcon: {
    // position: 'relative',
    height: Matrics.ms(7),
    width: Matrics.ms(375),

    resizeMode: 'cover',
    // position: 'absolute'
  }
});
