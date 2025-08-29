import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, Matrics, Typography } from '../../../Config';

const WalletSummary = ({ icon, amountText, description, variant = 'green' }) => {
  const isGreen = variant === 'green';

  return (
    <View
      style={[
        styles.container,
        isGreen ? styles.greenContainer : styles.blueContainer,
      ]}
    >
      <View style={styles.content}>
        <View style={[styles.iconWrapper, isGreen ? styles.greenBorder : styles.blueBorder]}>
          {icon}
        </View>
        <View style={styles.textContainer}>
          <Text
            style={[styles.amountText, isGreen ? styles.greenText : styles.blueText]}
          >
            {amountText}
          </Text>
          <Text
            style={[styles.descriptionText, isGreen ? styles.greenText : styles.blueText]}
          >
            {description}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: Matrics.ms(12),
    // marginHorizontal: Matrics.ms(16),
    marginTop: Matrics.ms(12),
    padding: Matrics.ms(12),
  },
  greenContainer: {
    backgroundColor: '#E6F4EC',
    borderColor: '#50C878',
    borderWidth: 1,
  },
  blueContainer: {
    backgroundColor: '#EEF2FF',
    borderColor: '#6B7EFF',
    borderWidth: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconWrapper: {
    marginRight: Matrics.ms(10),
    padding: Matrics.ms(6),
    borderRadius: Matrics.ms(6),
  },
  greenBorder: {
    backgroundColor: '#D9F3E3',
  },
  blueBorder: {
    backgroundColor: '#DCE1FF',
  },
  textContainer: {
    flex: 1,
  },
  amountText: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: '600',
    marginBottom: Matrics.ms(4),
  },
  descriptionText: {
    fontSize: Typography.fontSizes.fs14,
  },
  greenText: {
    color: '#198754',
  },
  blueText: {
    color: '#2F55EB',
  },
});

export default WalletSummary;
