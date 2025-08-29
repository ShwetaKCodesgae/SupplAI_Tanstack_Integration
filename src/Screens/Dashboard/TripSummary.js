import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { COLORS, IMAGES } from '../../Config';
import { CONST } from '../../Config';
import { Typography } from '../../Config';
import { Matrics } from '../../Config';
import { RootView } from '../../Components/Common/RootView';
import Header from '../../Components/Common/Header';
import { Button } from '../../Components/Common/Buttons';

const TripSummary = ({ navigation }) => {
  const performanceMetrics = [
    {
      label: CONST.TRIP_SUMMARY.FUEL_CONSUMPTION,
      value: '5Km/IL',
      badgeColor: COLORS.PICKUPBORDER,
      textColor: COLORS.GREEN,
    },
    {
      label: CONST.TRIP_SUMMARY.FUEL_WASTED_IDLING,
      value: '10 L',
      badgeColor: COLORS.DROPBORDER,
      textColor: COLORS.RED,
    },
    {
      label: CONST.TRIP_SUMMARY.BREAKING_HARSHLY,
      value: '15',
      badgeColor: COLORS.LIGHT_ORANGE,
      textColor: COLORS.ORANGE,
    },
    {
      label: CONST.TRIP_SUMMARY.HARSH_ACCELERATION,
      value: '15',
      badgeColor: COLORS.BACKGROUND,
      textColor: COLORS.GRAY,
    },
  ];

  const renderPerformanceMetric = (metric, index) => (
    <View key={index} style={styles.metricRow}>
      <Text style={styles.metricLabel}>{metric.label}</Text>
      <View
        style={[styles.metricBadge, { backgroundColor: metric.badgeColor }]}
      >
        <Text style={[styles.metricValue, { color: metric.textColor }]}>
          {metric.value}
        </Text>
      </View>
    </View>
  );

  return (
    <RootView>
      <Header
        title={CONST.TRIP_SUMMARY.TITLE}
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Completion Status */}
        <View style={styles.completionSection}>
          <View style={styles.completionIcon}>
            <Image source={IMAGES.TICK} style={styles.checkmark} />
          </View>
          {/* <Text style={styles.completedText}>
            {CONST.TRIP_SUMMARY.COMPLETED}
          </Text>
          <Text style={styles.completionTime}>05:43 PM on Jun 4, 2025</Text> */}
        </View>

        {/* Trip Duration Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Image
              source={IMAGES.TIME}
              style={[styles.cardIcon, { tintColor: 'blue' }]}
            />
            <Text style={styles.cardTitle}>
              {CONST.TRIP_SUMMARY.TRIP_DURATION}
            </Text>
          </View>
          <Text style={styles.durationValue}>00:00</Text>
          <Text style={styles.durationLabel}>
            {CONST.TRIP_SUMMARY.TOTAL_DRIVING_TIME}
          </Text>
        </View>

        {/* Trip Details Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Image
              source={IMAGES.MapPin}
              style={[styles.cardIcon, { tintColor: COLORS.GREEN }]}
            />
            <Text style={styles.cardTitle}>
              {CONST.TRIP_SUMMARY.TRIP_DETAILS}
            </Text>
          </View>
          <Text style={styles.detailText}>
            {CONST.TRIP_SUMMARY.STARTED} 05:43 PM on Jun 4, 2025
          </Text>
          <Text style={styles.detailText}>
            {CONST.TRIP_SUMMARY.COMPLETED_TIME} 05:43 PM on Jun 4, 2025
          </Text>
        </View>

        {/* Performance Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Image
              source={IMAGES.PROFILE}
              style={[styles.cardIcon, { tintColor: 'purple' }]}
            />
            <Text style={styles.cardTitle}>
              {CONST.TRIP_SUMMARY.TRIP_DETAILS}
            </Text>
            <View style={styles.performanceBadge}>
              <Text style={styles.performanceValue}>65%</Text>
            </View>
          </View>

          {/* SLA Section */}
          <View style={styles.slaSection}>
            <Text style={styles.slaLabel}>{CONST.TRIP_SUMMARY.SLA}</Text>
            <View style={styles.slaRow}>
              <Text style={styles.slaCalculation}>
                {CONST.TRIP_SUMMARY.SLA_CALCULATION}
              </Text>
              <View style={styles.lateBadge}>
                <Text style={styles.lateText}>
                  {CONST.TRIP_SUMMARY.LATE_STATUS}
                </Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
              <View style={styles.progressLate} />
            </View>
          </View>

          {/* Performance Metrics */}
          <View style={styles.metricsContainer}>
            {performanceMetrics.map((metric, index) =>
              renderPerformanceMetric(metric, index),
            )}
          </View>
        </View>

        {/* Payment Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{CONST.TRIP_SUMMARY.PAYMENT}</Text>
          <View style={styles.paymentSection}>
            <Text style={styles.paymentLabel}>
              {CONST.TRIP_SUMMARY.TOTAL_AMOUNT}
            </Text>
            <Text style={styles.paymentCalculation}>
              {CONST.TRIP_SUMMARY.CALCULATION}
            </Text>
            <Text style={styles.paymentTotal}>R1,236.25</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footerButtons}>
        <Button
          label={CONST.TRIP_SUMMARY.CLOSE_SUMMARY}
          onPress={() => {}}
          labelStyles={{ color: COLORS.BLACK }}
          customStyle={{
            backgroundColor: COLORS.HOME_TAB,
            borderColor: COLORS.BLACK,
            borderWidth: 1,
          }}
        />
        <Button
          label={CONST.TRIP_SUMMARY.CONTINUE_TRIP}
          onPress={() => {}}
          labelStyles={{ color: COLORS.CARD_BACKGROUND }}
          customStyle={{ backgroundColor: COLORS.BLACK }}
        />
      </View>
    </RootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Matrics.ms(20),
    paddingBottom: Matrics.ms(30),
  },
  completionSection: {
    alignItems: 'center',
    marginBottom: Matrics.ms(30),
  },
  completionIcon: {
    width: Matrics.ms(80),
    height: Matrics.ms(80),
    borderRadius: Matrics.ms(40),
    backgroundColor: COLORS.GREEN,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Matrics.ms(4),
  },
  checkmark: {
    width: Matrics.ms(40),
    height: Matrics.ms(40),
    resizeMode: 'contain',
    tintColor: COLORS.WHITE,
  },
  completedText: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: '500',
    color: COLORS.BLACK,
    marginBottom: Matrics.ms(4),
  },
  completionTime: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GRAY,
  },
  card: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: Matrics.ms(5),
    padding: Matrics.ms(16),
    marginBottom: Matrics.ms(8),
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Matrics.ms(12),
  },
  cardIcon: {
    width: Matrics.ms(20),
    height: Matrics.ms(20),
    resizeMode: 'contain',
    marginRight: Matrics.ms(8),
  },
  cardTitle: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: '600',
    color: COLORS.BLACK,
    flex: 1,
  },
  durationValue: {
    fontSize: Typography.fontSizes.fs24,
    fontWeight: 'bold',
    color: COLORS.BLACK,
    marginBottom: Matrics.ms(4),
  },
  durationLabel: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRAY,
  },
  detailText: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.BLACK,
    marginBottom: Matrics.ms(4),
  },
  performanceBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: Matrics.ms(8),
    paddingVertical: Matrics.ms(4),
    borderRadius: Matrics.ms(12),
  },
  performanceValue: {
    fontSize: Typography.fontSizes.fs12,
    fontWeight: '500',
    color: '#FF9800',
  },
  slaSection: {
    marginBottom: Matrics.ms(16),
  },
  slaLabel: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '500',
    color: COLORS.BLACK,
    marginBottom: Matrics.ms(8),
  },
  slaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Matrics.ms(8),
  },
  slaCalculation: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRAY,
  },
  lateBadge: {
    backgroundColor: '#FFE8F0',
    paddingHorizontal: Matrics.ms(8),
    paddingVertical: Matrics.ms(4),
    borderRadius: Matrics.ms(12),
  },
  lateText: {
    fontSize: Typography.fontSizes.fs10,
    fontWeight: '500',
    color: COLORS.RED,
  },
  progressBar: {
    height: Matrics.ms(6),
    backgroundColor: COLORS.BLACK,
    borderRadius: Matrics.ms(3),
    flexDirection: 'row',
  },
  progressFill: {
    flex: 7,
    backgroundColor: COLORS.BLACK,
    borderRadius: Matrics.ms(3),
  },
  progressLate: {
    flex: 3,
    backgroundColor: COLORS.RED,
    borderRadius: Matrics.ms(3),
  },
  metricsContainer: {
    gap: Matrics.ms(8),
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.BLACK,
    flex: 1,
  },
  metricBadge: {
    paddingHorizontal: Matrics.ms(8),
    paddingVertical: Matrics.ms(4),
    borderRadius: Matrics.ms(12),
  },
  metricValue: {
    fontSize: Typography.fontSizes.fs10,
    fontWeight: '500',
  },
  paymentSection: {
    backgroundColor: '#E8F5E8',
    borderRadius: Matrics.ms(8),
    padding: Matrics.ms(12),
    marginTop: Matrics.ms(8),
    borderLeftWidth: 3,
    borderLeftColor: COLORS.GREEN,
  },
  paymentLabel: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '500',
    color: COLORS.BLACK,
    marginBottom: Matrics.ms(4),
  },
  paymentCalculation: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRAY,
    marginBottom: Matrics.ms(8),
  },
  paymentTotal: {
    fontSize: Typography.fontSizes.fs18,
    fontWeight: 'bold',
    color: COLORS.GREEN,
  },
  footerButtons: {
    // position: 'absolute',
    // bottom: 0,
    // left: 0,
    // right: 0,
    flexDirection: 'row',
    gap: Matrics.ms(10),
    width: Matrics.screenWidth - 30,
    alignSelf: 'center',
    paddingVertical: Matrics.ms(20),
    // backgroundColor: COLORS.WHITE,
    // borderTopWidth: 1,
    // borderTopColor: '#E0E0E0',
  },
  closeButton: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.BLACK,
    borderRadius: Matrics.ms(8),
    paddingVertical: Matrics.ms(12),
    alignItems: 'center',
    marginRight: Matrics.ms(8),
  },
  closeButtonText: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '500',
    color: COLORS.BLACK,
  },
  continueButton: {
    flex: 1,
    backgroundColor: COLORS.BLACK,
    borderRadius: Matrics.ms(8),
    paddingVertical: Matrics.ms(12),
    alignItems: 'center',
    marginLeft: Matrics.ms(8),
  },
  continueButtonText: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '500',
    color: COLORS.WHITE,
  },
});

export default TripSummary;
