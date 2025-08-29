import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  Image,
  StyleSheet,
} from 'react-native';
import { COLORS, IMAGES, Matrics, Typography, CONST } from '../../../Config';
import { Button } from '../../../Components/Common/Buttons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeCard = ({
  from,
  to,
  steps = [],
  estTime,
  distance,
  status,
  activeTab,
  isExpanded = false,
  onToggleExpand,
  hasWaypoints,
  onViewPress,
  onDeclinePress,
}) => {
  const animation = useRef(new Animated.Value(isExpanded ? 1 : 0)).current;
  const isCancelled = status === 'Cancelled';
  const isUrgent = status === 'Urgent';
  useEffect(() => {
    Animated.timing(animation, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [isExpanded]);

  const stepHeight = Matrics.ms(52);
  const collapsedHeight = stepHeight; // show first step only
  const expandedHeight = steps.length * stepHeight;
  const animatedHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [collapsedHeight, expandedHeight],
  });

  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <View style={styles.routeContainer}>
        <View>
          <Text style={styles.route}>{`${from} – ${to}`}</Text>
          <Text style={styles.estimate}>
            ⏱ {CONST.HOME.EST_TIME}: {estTime} ({distance})
          </Text>
        </View>
        {activeTab === 'upcoming' && status && <View></View>}
      </View>
      <View style={styles.card}>
        {
          <View style={styles.row}>
            <View style={styles.animatedView}>
              {steps.map((step, i) => renderStep(step, i === steps.length - 1))}
            </View>
          </View>
        }

        <View style={styles.buttonRow}>
          {activeTab === 'completed' ? (
            // <TouchableOpacity
            //   onPress={onViewPress}
            //   activeOpacity={CONST.activeOpacity}
            //   style={{
            //     backgroundColor: COLORS.BLACK,
            //     alignSelf: 'center',
            //     width: '100%',
            //     borderRadius: Matrics.ms(5),
            //     paddingVertical: Matrics.ms(6),
            //   }}
            // >
            //   <Text
            //     style={{
            //       color: COLORS.CARD_BACKGROUND,

            //       alignSelf: 'center',
            //       fontSize: Typography.fontSizes.fs14,
            //     }}
            //   >
            //     {CONST.HOME.VIEW}
            //   </Text>
            // </TouchableOpacity>
            <></>
          ) : (
            <>
              <Button
                label={CONST.HOME.DECLINE}
                onPress={() => {}}
                labelStyles={{
                  color: COLORS.BLACK,
                  paddingVertical: Matrics.ms(6),
                }}
                customStyle={{ backgroundColor: COLORS.HOME_TAB }}
              />
              <Button
                label={CONST.HOME.VIEW}
                onPress={onViewPress}
                labelStyles={{
                  color: COLORS.CARD_BACKGROUND,
                  paddingVertical: Matrics.ms(6),
                  fontSize: Typography.fontSizes.fs14,
                }}
                customStyle={{ backgroundColor: COLORS.BLACK }}
              />
            </>
          )}
        </View>
      </View>
    </View>
  );
};

const renderStep = (step, isLast) => (
  console.log(step, 'steprenderSteprenderSteprenderSteprenderStep'),
  (
    <View style={[styles.stepContainer, { maxHeight: 'auto' }]}>
      <View style={styles.iconColumn}>
        <View style={[step.type === 'final' ? styles.finalDot : styles.dot]} />
        {!isLast && <View style={styles.verticalLine} />}
      </View>
      <View style={styles.stepContent}>
        <Text style={styles.point}>
          
          {step.pickUpPoint} → {step.dropOffPoint}
        </Text>
        <Text style={styles.date}>
          ⏱ Date: {new Date(step.plannedDropOffDT).toLocaleDateString()}
        </Text>
      </View>
    </View>
  )
);

const styles = StyleSheet.create({
  container: {
    margin: Matrics.ms(10),
    marginHorizontal: Matrics.ms(20),
  },
  routeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
  },
  route: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '600',
    marginBottom: Matrics.ms(5),
    color: COLORS.BLACK,
  },
  badgeBase: {
    paddingHorizontal: Matrics.ms(10),
    paddingVertical: Matrics.ms(2),
    alignSelf: 'flex-start',
  },

  badgeText: {
    fontSize: Typography.fontSizes.fs11,
    fontWeight: '600',
  },
  badgeTextUrgent: { color: COLORS.MANGO },
  badgeTextCancelled: { color: COLORS.RED },
  estimate: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRAY,
    marginBottom: Matrics.ms(10),
  },
  card: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    padding: Matrics.ms(10),
    borderRadius: Matrics.ms(10),
    shadowColor: COLORS.BLACK,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
  },
  row: {
    flexDirection: 'row',
  },
  animatedView: {
    flex: 0.9,
    overflow: 'hidden',
  },
  arrowContainer: {
    alignItems: 'center',
    flex: 0.1,
  },
  arrow: {
    width: Matrics.ms(22),
    height: Matrics.ms(22),
    resizeMode: 'contain',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Matrics.ms(10),
    // gap: Matrics.ms(10),
  },
  declineBtn: {
    flex: 1,
    backgroundColor: COLORS.HOME_TAB,
    padding: Matrics.ms(6),
    marginRight: Matrics.ms(5),
    borderRadius: Matrics.ms(5),
  },
  viewBtn: {
    flex: 1,
    backgroundColor: COLORS.BLACK,
    padding: Matrics.ms(6),
    marginLeft: Matrics.ms(5),
    borderRadius: Matrics.ms(5),
  },
  declineText: {
    textAlign: 'center',
    color: COLORS.BLACK,
    paddingVertical: Matrics.ms(5),
  },
  viewText: {
    textAlign: 'center',
    color: COLORS.CARD_BACKGROUND,
    paddingVertical: Matrics.ms(5),
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: Matrics.ms(8),
  },
  iconColumn: {
    width: Matrics.ms(20),
    alignItems: 'center',
    position: 'relative',
  },
  dot: {
    width: Matrics.ms(8),
    height: Matrics.ms(8),
    borderRadius: Matrics.ms(4),
    backgroundColor: COLORS.BLACK,
    zIndex: 1,
    top: Matrics.ms(5),
  },
  finalDot: {
    width: Matrics.ms(8),
    height: Matrics.ms(8),
    // borderRadius: Matrics.ms(4),
    backgroundColor: COLORS.BLACK,
    zIndex: 1,
    top: Matrics.ms(5),
  },
  verticalLine: {
    position: 'absolute',
    top: Matrics.ms(8),
    width: 1,
    height: '100%',
    backgroundColor: COLORS.BLACK,
    zIndex: 0,
  },

  stepContent: {
    marginLeft: Matrics.ms(10),
    flex: 1,
  },
  point: {
    fontSize: Typography.fontSizes.fs13,
    marginBottom: Matrics.ms(2),
    color: COLORS.BLACK,
  },
  date: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRAY,
    marginBottom: Matrics.ms(5),
  },
});

export default HomeCard;
