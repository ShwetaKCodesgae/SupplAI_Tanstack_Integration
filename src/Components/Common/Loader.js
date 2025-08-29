// --------------- LIBRARIES ---------------
import React from 'react';
import { View, Modal, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { COLORS, Matrics, Typography } from '../../Config';

// --------------- COMPONENT DECLARATION ---------------
export const Loader = ({ visible, label = null }) => {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      statusBarTranslucent={true}
    >
      <View style={styles.container}>
        <View style={styles.card}>
          <ActivityIndicator size={'small'} color={COLORS.BLACK} />
          <Text style={styles.label}>{label ?? 'Loading...'}</Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'transparent',
    height: '100%',
    width: '100%',
    alignItems: 'center',
  },
  card: {
    height: Matrics.mvs(55),
    paddingHorizontal: Matrics.s(20),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: Matrics.mvs(6),
    flexDirection: 'row',
    maxWidth: '90%',
    shadowColor: COLORS.BLACK,
    shadowOffset: { width: Matrics.s(0), height: Matrics.vs(0) },
    shadowRadius: Matrics.ms(20),
    shadowOpacity: 0.2,
    elevation: 2,
    // ...AppStyle.shadow,
  },
  label: {
    fontSize: Typography.fontSizes.fs10,
    color: COLORS.BLACK,
    // fontFamily: Typography.fontFamily.NunitoSans.Regular,
    marginLeft: Matrics.s(8),
  },
});
