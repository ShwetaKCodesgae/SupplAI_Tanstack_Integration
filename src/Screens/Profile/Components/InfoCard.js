// components/InfoCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, Matrics, Typography } from '../../../Config'; 

const InfoCard = ({ icon1,icon2, label1,label2,value1, value2, backgroundColor }) => {
  return (
    <View style={{flexDirection:'row',   marginHorizontal: Matrics.ms(8),}}>
        <View style={[styles.card, { backgroundColor: backgroundColor || COLORS.CARD_BACKGROUND }]}>
          <View >{icon1}</View>
          <View>
            <Text style={styles.label}>{label1}</Text>
            <Text style={styles.value}>{value1}</Text>
          </View>
      </View>
        <View style={[styles.card, { backgroundColor: backgroundColor || COLORS.CARD_BACKGROUND }]}>
            <View >{icon2}</View>
              <View>
          <Text style={styles.label}>{label2}</Text>
          <Text style={styles.value}>{value2}</Text>
          </View>
          </View>
          </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: Matrics.ms(12),
    borderRadius: Matrics.ms(12),
    alignItems: 'center',
    flexDirection:'row',
    gap: Matrics.ms(10),
    margin: Matrics.ms(5),
    backgroundColor: COLORS.LIGHT_PARROTGREEN,
  },
  icon: {
    marginBottom: Matrics.ms(10),
  },
  label: {
    fontSize: Typography.fontSizes.fs12,
    fontWeight: '400',
    color: COLORS.LABEL_TEXT,
    marginBottom: Matrics.ms(0),
  },
  value: {
    fontSize: Typography.fontSizes.fs18,
    fontWeight: 'bold',
    color: COLORS.BLACK,
  },
});

export default InfoCard;
