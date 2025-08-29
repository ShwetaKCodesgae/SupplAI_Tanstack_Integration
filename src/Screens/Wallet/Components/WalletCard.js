import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, IMAGES, Matrics, Typography, CONST } from '../../../Config';

const WalletCard = ({ amount = 'R570' }) => {
  return (
    <LinearGradient
      colors={['#3F3F46', '#18181B', '#3F3F46']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <Image
        source={IMAGES.WALLET_ICON} // <- Add a PNG pattern with alpha
        style={styles.pattern}
        resizeMode="repeat"
      />

      <View style={styles.content}>
        <View style={styles.leftContent}>
          <Text style={styles.label}>{CONST.WALLET.TOTAL_EARNINGS}</Text>
          <Text style={styles.amount}>{amount}</Text>
          <Text style={styles.subtitle}>{CONST.WALLET.THIS_TRIP}</Text>
        </View>
        {/* <View style={styles.iconWrapper}> */}
          <Image source={IMAGES.WALLET_ICON} style={styles.walletIcon} />
        {/* </View> */}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: Matrics.ms(12),
    padding: Matrics.ms(16),
    // marginHorizontal: Matrics.ms(12),
    marginTop: Matrics.ms(20),
    overflow: 'hidden', // Important to clip background pattern
  },
  pattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.15, // Control visibility of pattern
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftContent: {
    flex: 1,
  },
  label: {
    color: COLORS.CARD_BACKGROUND,
    fontSize: Typography.fontSizes.fs12,
    marginBottom: Matrics.ms(4),
  },
  amount: {
    fontSize: Typography.fontSizes.fs24,
    color: COLORS.GREEN1,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.CARD_BACKGROUND,
    fontSize: Typography.fontSizes.fs10,
    marginTop: Matrics.ms(4),
  },
  iconWrapper: {
    width: Matrics.ms(50),
    height: Matrics.ms(50),
    backgroundColor: '#FFFFFF20',
    borderRadius: Matrics.ms(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletIcon: {
    width: Matrics.ms(45),
    height: Matrics.ms(45),
    resizeMode: 'contain',
    tintColor: COLORS.CARD_BACKGROUND, // Ensure icon color matches text
  },
});

export default WalletCard;
