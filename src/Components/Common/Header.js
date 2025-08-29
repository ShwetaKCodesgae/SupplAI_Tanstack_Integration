import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, CONST, IMAGES, Matrics, Typography } from '../../Config';

const Header = ({ title, showRightIcon = false, onBackPress }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* LeftView */}
      <View style={styles.leftView}>
        <TouchableOpacity
          onPress={onBackPress ? onBackPress : () => navigation.goBack()}
          activeOpacity={CONST.activeOpacity}
        >
          <Image source={IMAGES.BACK} style={styles.icon} />
        </TouchableOpacity>
      </View>

      {/* CenterView */}
      <View style={styles.centerView}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* RightView */}
      <View style={styles.rightView}>
        {showRightIcon && (
          <TouchableOpacity>
            <View>
              <Image source={IMAGES.BELL} style={styles.bell} />
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Matrics.ms(10),
    paddingHorizontal: Matrics.ms(16),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.SCREEN_BG,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.OVERLAY_DARK_10,
  },
  leftView: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerView: {
    flex: 2,
    alignItems: 'center',
  },
  rightView: {
    flex: 1,
    alignItems: 'flex-end',
  },
  icon: {
    width: Matrics.ms(6),
    height: Matrics.ms(14),
    resizeMode: 'contain',
  },
  bell: {
    width: Matrics.ms(24),
    height: Matrics.ms(24),
    resizeMode: 'contain',
  },
  iconPlaceholder: {
    width: Matrics.ms(24),
    height: Matrics.ms(24),
  },
  title: {
    fontSize: Typography.fontSizes.fs12,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  dot: {
    position: 'absolute',
    right: -2,
    top: -2,
    width: 8,
    height: 8,
    backgroundColor: 'red',
    borderRadius: 4,
  },
});

export default Header;
