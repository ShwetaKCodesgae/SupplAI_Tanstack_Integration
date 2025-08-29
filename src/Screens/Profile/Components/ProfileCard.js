import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS,Matrics, Typography } from '../../../Config';

const ProfileCard = ({ title, children,extraCardStyle,extraTitleStyle }) => (
  <View style={[styles.card,extraCardStyle]}>
    <Text style={[styles.title,extraTitleStyle]}>{title}</Text>
    <View>{children}</View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: Matrics.ms(12),
    padding: Matrics.ms(16),
    marginVertical: Matrics.ms(8),
    marginHorizontal: Matrics.ms(12),
    elevation: 2,
  },
  title: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: 'bold',
    marginBottom: Matrics.ms(10),
    color: COLORS.INPUT_TEXT,
  },
});

export default ProfileCard;
