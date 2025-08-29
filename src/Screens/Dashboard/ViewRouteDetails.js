import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ImageBackground,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { COLORS, IMAGES, CONST, Matrics, Typography } from '../../Config';
import { RootView } from '../../Components/Common/RootView';
import Header from '../../Components/Common/Header';
import { Button } from '../../Components/Common/Buttons';
import { useSelector } from 'react-redux';
import { useHomeActions } from '../../Redux/Hooks/useHomeActions';
import ToastMessage from '../../Helpers/ToastMessage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ViewRouteDetails = ({ navigation, route }) => {
  const Home = useSelector(state => state?.Home);
  const Auth = useSelector(state => state?.Auth);
  const { fetchAllocatedLoadsData, fetchStartJourneyData } = useHomeActions();
  const [buttonLabel, setButtonLabel] = useState('ACCEPT');

  const [routeStopsData, setRouteStopsData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStartJourneyLoading, setIsStartJourneyLoading] = useState(false);

  useEffect(() => {
    if (route?.params?.journeyId) {
      fetchAllocatedLoadsDataApiCall();
    }
  }, [route?.params?.journeyId]);

  useEffect(() => {
    getSuccessAllocatedLoadsData();
  }, [Home?.isgetAllocatedLoads]);

  useEffect(() => {
    getSuccessStartJourneyData();
  }, [Home?.isStartJourney]);

  function getSuccessAllocatedLoadsData() {
    if (Home?.isgetAllocatedLoads === true && isLoading) {
      setIsLoading(false);
      console.log(Home?.allocatedLoadsData, 'allocatedLoadsData');
      if (Home?.allocatedLoadsData) {
        const apiData = Home?.allocatedLoadsData;
        if (Array.isArray(apiData)) {
          const formattedData = apiData.map((item, index) => ({
            id: index + 1,
            city: item.pickUpPoint || 'Unknown',
            date: formatDate(item.plannedPickUpDT), // Function below
            distance: `${item.distance || 0}km`,
            address: `${item.pickUpPoint || ''} → ${item.dropOffPoint || ''}`,
            pickup: [`Pickup at ${item.pickUpPoint}`],
            drop: [`Drop at ${item.dropOffPoint}`],
          }));

          setRouteStopsData(formattedData);
        }
      }
    } else if (Home?.isgetAllocatedLoads === false && isLoading) {
      setIsLoading(false);
      console.log(Home?.allocatedLoadsData, 'allocatedLoadsData error');
      // Don't show error toast for session expired - let SessionExpiredProvider handle it
      if (!Home?.message?.includes('Invalid or expired token')) {
        ToastMessage.error(Home?.message || 'Failed to load route details');
      }
    }
  }

  async function fetchAllocatedLoadsDataApiCall() {
    setIsLoading(true);
    let params = {
      journeyId: route?.params?.journeyId,
    };
    console.log('fetchAllocatedLoadsDataApiCall params:', params);
    fetchAllocatedLoadsData(params, Auth?.initialtoken);
  }

  function getSuccessStartJourneyData() {
    if (Home?.isStartJourney === true && isStartJourneyLoading) {
      setIsStartJourneyLoading(false);
      console.log(Home?.startJoureyData, 'startJourneyData');
      ToastMessage.success(Home?.message || 'Journey started successfully');
      // navigation.navigate('RouteDetails');

      // navigation.navigate('RouteDetails', {
      //   journeyId: route?.params?.journeyId,
      // });
    } else if (Home?.isStartJourney === false && isStartJourneyLoading) {
      setIsStartJourneyLoading(false);
      console.log(Home?.startJoureyData, 'startJourneyData error');
      ToastMessage.error(Home?.message || 'Failed to start journey');
    }
  }

  async function fetchStartJourneyDataApiCall() {
    setIsStartJourneyLoading(true);
    let params = {
      id: route?.params?.journeyId,
    };
    console.log('fetchStartJourneyDataApiCall params:', params);
    fetchStartJourneyData(params, Auth?.initialtoken);
  }

  function formatDate(isoDate) {
    if (!isoDate) return 'N/A';
    const date = new Date(isoDate);
    return `${date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
    })}, ${date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })}`;
  }

  const renderTimelineCard = ({ item, index }) => {
    // const isLast = index === routeStops.length - 1;
    return (
      <View style={styles.timelineRow}>
        {/* Left Timeline */}
        <View style={styles.timelineIndicator}>
          <View style={styles.circle}>
            <Text style={styles.circleText}>{item.id}</Text>
          </View>
          {<View style={styles.verticalLine} />}
        </View>

        {/* Right Card */}
        <View style={styles.card}>
          <Text style={styles.title}>{item.city}</Text>

          <View style={styles.rowBetween}>
            <Text style={styles.date}>{item.date}</Text>

            <Text style={styles.distance}>{item.distance}</Text>
          </View>
          <View style={styles.addressRow}>
            <Image
              source={IMAGES.MapPin}
              style={[styles.iconImage, { alignSelf: 'flex-start', top: 2 }]}
              resizeMode="contain"
            />
            <Text style={styles.address}>{item.address}</Text>
          </View>

          {/* Pickup */}
          <View
            style={[
              styles.itemBox,
              {
                backgroundColor: COLORS.PICKUPBG,
                borderColor: COLORS.PICKUPBORDER,
              },
            ]}
          >
            <View style={styles.dotTypeView}>
              <View style={[styles.dot, { backgroundColor: COLORS.GREEN }]} />
              <Text style={[styles.label, { color: COLORS.GREEN }]}>
                {CONST.HOME.PICKUP}
              </Text>
            </View>
            <Text style={styles.itemList}>
              {item.pickup.length ? item.pickup.join(', ') : 'None'}
            </Text>
          </View>

          {/* Drop */}
          <View
            style={[
              styles.itemBox,
              {
                backgroundColor: COLORS.DROPBG,
                borderColor: COLORS.DROPBORDER,
              },
            ]}
          >
            <View style={styles.dotTypeView}>
              <View style={[styles.dot, { backgroundColor: COLORS.RED }]} />
              <Text style={[styles.label, { color: COLORS.RED }]}>
                {CONST.HOME.DROP}
              </Text>
            </View>
            <Text style={styles.itemList}>
              {item.drop.length ? item.drop.join(', ') : 'None'}
            </Text>
          </View>
        </View>
      </View>
    );
  };
  // const onPressAccept = () => {
  //   console.log(Home?.startJoureyData?.status, 'sdgjkhsdkug');
  //   if (Home?.startJoureyData?.status === 'In Progress') {
  //     navigation.navigate('RouteDetails', {
  //       journeyId: route?.params?.journeyId,
  //     });
  //   } else {
  //     fetchStartJourneyDataApiCall();
  //   }
  // };
  const onPressAccept = () => {
    if (buttonLabel === 'ACCEPT') {
      setButtonLabel('Start Journey');
    } else {
      fetchStartJourneyDataApiCall();
    }
  };
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <RootView loading={isLoading || isStartJourneyLoading}>
        <Header
          title={CONST.HOME.ROUTEDETAILS}
          showRightIcon={false}
          onBackPress={() => navigation.goBack()}
        />
        <View style={styles.container}>
          <FlatList
            data={routeStopsData}
            renderItem={renderTimelineCard}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: Matrics.ms(20) }}
          />
        </View>

        {routeStopsData?.length > 0 &&
          route?.params?.activeTab === 'upcoming' && (
            <TouchableOpacity
              onPress={buttonLabel}
              activeOpacity={CONST.activeOpacity}
              style={{
                backgroundColor: COLORS.BLACK,
                alignSelf: 'center',
                width: '88%',
                borderRadius: Matrics.ms(5),
                marginBottom: insets.bottom || 20,
                paddingVertical: Matrics.ms(7),
              }}
            >
              <Text
                style={{
                  color: COLORS.CARD_BACKGROUND,
                  // paddingVertical: Matrics.ms(4),
                  alignSelf: 'center',
                  fontSize: Typography.fontSizes.fs11,
                  // marginBottom: insets.bottom || 20,
                }}
              >
                {buttonLabel}
              </Text>
            </TouchableOpacity>
          )}
        {/* <Button
          label={buttonLabel}
          customButtonStyle={{
            backgroundColor: COLORS.BLACK,
            // bottom: Matrics.ms(20),

            marginBottom: insets.bottom || 20,
            borderRadius: Matrics.ms(4),
          }}
          onPress={onPressAccept}
          width={'88%'}
          labelStyles={{
            color: COLORS.CARD_BACKGROUND,
            fontSize: Typography.fontSizes.fs11,
          }}
        /> */}
      </RootView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.SCREEN_BG,
    // paddingVertical: Matrics.ms(8),
    paddingRight: Matrics.ms(8),
    paddingLeft: Matrics.ms(5),
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Matrics.ms(15),
  },
  timelineIndicator: {
    width: Matrics.ms(40),
    alignItems: 'center',
    top: Matrics.ms(6),
  },
  circle: {
    width: Matrics.ms(28),
    height: Matrics.ms(28),
    borderRadius: Matrics.ms(14),
    backgroundColor: COLORS.BLACK,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleText: {
    color: COLORS.CARD_BACKGROUND,
    fontWeight: '600',
    fontSize: Typography.fontSizes.fs12,
  },
  verticalLine: {
    width: 1,
    flex: 1,
    backgroundColor: COLORS.GRAY,
  },
  card: {
    flex: 1,
    top: Matrics.ms(10),
    padding: Matrics.ms(12),
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: Matrics.ms(10),
    // borderWidth: 1,
    // borderColor: COLORS.LIGHT_GRAY,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Matrics.ms(0),
  },
  title: {
    fontWeight: '600',
    fontSize: Typography.fontSizes.fs16,
  },
  date: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRADIENT2,
  },
  distance: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRADIENT2,
    marginBottom: Matrics.ms(5),
    textAlign: 'right',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  address: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRADIENT2,
    marginLeft: Matrics.ms(4),
    flex: 1,
    flexWrap: 'wrap',
  },
  iconImage: {
    width: Matrics.ms(14),
    height: Matrics.ms(14),
    resizeMode: 'contain',
    marginTop: Matrics.ms(2),
  },
  dotTypeView: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Matrics.ms(6),
    marginBottom: Matrics.ms(4),
  },
  dot: {
    width: Matrics.ms(8),
    height: Matrics.ms(8),
    borderRadius: Matrics.ms(4),
  },
  label: {
    fontWeight: '600',
    fontSize: Typography.fontSizes.fs12,
  },
  itemBox: {
    borderRadius: Matrics.ms(6),
    padding: Matrics.ms(10),
    marginTop: Matrics.ms(7),
    borderWidth: 1,
  },
  itemList: {
    fontSize: Typography.fontSizes.fs11,
    color: COLORS.GRAY,
  },
});

export default ViewRouteDetails;
