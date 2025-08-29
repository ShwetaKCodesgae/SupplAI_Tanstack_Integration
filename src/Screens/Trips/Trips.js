import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { COLORS, IMAGES } from '../../Config';
import { CONST } from '../../Config';
import { Typography } from '../../Config';
import { Matrics } from '../../Config';
import { RootView } from '../../Components/Common/RootView';
import Header from '../../Components/Common/Header';
import { orders } from '../../Components/Common/JSONData';

const Trips = () => {
  const [tripsData, setTripsData] = useState(orders ?? []);

  return (
    <RootView>
      <Header title={CONST.ORDER_DETAILS.HEADER_TITLE} showRightIcon={true} />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* STATS (Still static for now) */}
        <View style={styles.statsRow}>
          <StatusCard
            label={CONST.ORDER_DETAILS.COMPLETE_LOAD}
            value="12"
            icon={IMAGES.LOAD}
          />
          <StatusCard
            label={CONST.ORDER_DETAILS.CANCELLED}
            value="28"
            icon={IMAGES.CANCELLED}
          />
          <StatusCard
            label={CONST.ORDER_DETAILS.DELAYED}
            value="5"
            icon={IMAGES.DELAYED}
          />
          <StatusCard
            label={CONST.ORDER_DETAILS.ON_TIME}
            value="94%"
            icon={IMAGES.TIMER}
          />
        </View>

        {/* Render dynamic orders */}
        {tripsData?.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ScrollView>
    </RootView>
  );
};

const StatusCard = ({ label, value, icon }) => (
  <View
    style={[styles.statusCard, { backgroundColor: COLORS.CARD_BACKGROUND }]}
  >
    <Image source={icon} style={styles.statusIcon} />
    <View>
      <Text style={styles.statusLabel}>{label}</Text>
      <Text style={styles.statusValue}>{value}</Text>
    </View>
  </View>
);

const OrderCard = ({ order }) => {
  const statusColor = order.statusColor;
  return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderTitle}>
          {CONST.ORDER_DETAILS.HEADER_TITLE}
        </Text>
        <Text style={[styles.statusTag, { backgroundColor: statusColor }]}>
          {order.status}
        </Text>
      </View>

      <Image
        source={IMAGES.TRUCK}
        style={styles.truckImage}
        resizeMode="contain"
      />
      <View style={styles.bottomView}>
        <Text style={styles.routeText}>
          {order.from} → {order.to}
        </Text>

        <View style={styles.etaBar}>
          <View style={[styles.etaProgress, { width: `${order.progress}%` }]} />
        </View>
        <Text style={styles.etaText}>{order.eta}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>
            🕒 {CONST.ORDER_DETAILS.ACTUAL_DATETIME} - {order.actualDate}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>
            📦 {CONST.ORDER_DETAILS.PACKAGE_TEXT} {order.cartons}{' '}
            {CONST.ORDER_DETAILS.CARTONS}
          </Text>
          <Image source={IMAGES.BARCODE} style={styles.barCode} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Matrics.ms(18),
    // backgroundColor: COLORS.SECONDARY,
  },
  header: {
    fontSize: Typography.fontSizes.fs20,
    fontWeight: 'bold',
    marginBottom: Matrics.ms(12),
    color: COLORS.INPUT_TEXT,
  },
  statusIcon: {
    width: Matrics.ms(47),
    height: Matrics.ms(47),
    resizeMode: 'contain',
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Matrics.ms(16),
  },
  statusCard: {
    width: '48%',
    padding: Matrics.ms(12),
    borderRadius: Matrics.ms(12),
    flexDirection: 'row',
    gap: Matrics.ms(7),
    marginBottom: Matrics.ms(10),
  },
  statusLabel: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.BLACK,
  },
  statusValue: {
    fontSize: Typography.fontSizes.fs20,
    fontWeight: 'bold',
    color: COLORS.INPUT_TEXT,
  },
  bottomView: {
    marginHorizontal: Matrics.ms(12),
  },
  orderCard: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: 10,
    padding: Matrics.ms(14),
    marginBottom: Matrics.ms(16),
  },
  barCode: {
    width: Matrics.ms(90),
    height: Matrics.ms(35),
    resizeMode: 'contain',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: Matrics.ms(10),
    marginVertical: Matrics.ms(5),
    marginBottom: Matrics.ms(10),
  },
  orderTitle: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: 'bold',
    color: COLORS.INPUT_TEXT,
  },
  statusTag: {
    paddingHorizontal: Matrics.ms(12),
    paddingVertical: Matrics.ms(2),
    borderRadius: Matrics.ms(20),
    color: COLORS.CARD_BACKGROUND,
    fontWeight: 'bold',
    fontSize: Typography.fontSizes.fs10,
  },
  truckImage: {
    width: '100%',
    height: 100,
    marginBottom: Matrics.ms(10),
  },
  routeText: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: 'bold',
    color: COLORS.INPUT_TEXT,
    textAlign: 'center',
    marginBottom: Matrics.ms(10),
  },
  etaBar: {
    height: 6,
    backgroundColor: COLORS.LIGHT_GRAY,
    borderRadius: 4,
    marginBottom: Matrics.ms(6),
  },
  etaProgress: {
    height: '100%',
    backgroundColor: COLORS.BLUE,
    borderRadius: 4,
  },
  etaText: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GRAY_TEXT,
    textAlign: 'center',
    marginBottom: Matrics.ms(12),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Matrics.ms(8),
  },
  label: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.INPUT_TEXT,
  },
});

export default Trips;
