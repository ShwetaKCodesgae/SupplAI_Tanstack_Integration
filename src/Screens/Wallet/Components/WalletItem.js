import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, IMAGES, Matrics, Typography } from '../../../Config';

const WalletItem = ({ title, subtitle, amount, isCredit,icon }) => {
  return (
    <View style={styles.container}>
        <Image source={icon} style={styles.icon} />
      <View style={styles.left}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <Text style={[styles.amount, { color: COLORS.GREEN }]}>
        {isCredit ? '+' : '-'}₹{amount}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Matrics.ms(10),
    paddingHorizontal: Matrics.ms(10),
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    borderRadius: Matrics.ms(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Matrics.ms(10),
    marginBottom: Matrics.ms(10),
  },
  icon:{
    height: Matrics.ms(30),
    width: Matrics.ms(30),
    resizeMode: 'contain',
  },
  left: {
    flex: 1,
  },
  title: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  subtitle: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRAY,
  },
  amount: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '600',
  },
});

export default WalletItem;
