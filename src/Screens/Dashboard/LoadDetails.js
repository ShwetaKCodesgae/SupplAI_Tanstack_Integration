import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
} from 'react-native';
import { RootView } from '../../Components/Common/RootView';
import Header from '../../Components/Common/Header';
import { COLORS, CONST, IMAGES, Matrics, Typography } from '../../Config';
import { Button } from '../../Components/Common/Buttons';
import CustomDropdown from '../../Components/Common/Dropdown';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useHomeActions } from '../../Redux/Hooks';
import { useSelector } from 'react-redux';
import ToastMessage from '../../Helpers/ToastMessage';

const LoadDetails = ({ navigation, route }) => {
  const Auth = useSelector(state => state?.Auth);
  const Home = useSelector(state => state?.Home);

  const { fetchPickUpData, fetchDropOffData } = useHomeActions();
  const [cargoTypeOpen, setCargoTypeOpen] = useState(false);
  const [cargoType, setCargoType] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [cargoTypeItems, setCargoTypeItems] = useState([
    { label: 'Refrigerated Cargo', value: 'electronics' },
    { label: 'Box Truck Cargo', value: 'furniture' },
    { label: 'Dry Van Cargo', value: 'food' },
  ]);
  const [notes, setNotes] = useState('');
  const [odometerReading, setOdometerReading] = useState('');

  // Calendar and Time Picker State
  const [pickUpDate, setPickUpDate] = useState(new Date());
  const [pickUpTime, setPickUpTime] = useState(new Date());
  const [dropOffDate, setDropOffDate] = useState(new Date());
  const [dropOffTime, setDropOffTime] = useState(new Date());
  const [showPickUpDatePicker, setShowPickUpDatePicker] = useState(false);
  const [showPickUpTimePicker, setShowPickUpTimePicker] = useState(false);
  const [showDropOffDatePicker, setShowDropOffDatePicker] = useState(false);
  const [showDropOffTimePicker, setShowDropOffTimePicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const screen = route?.params?.screen;
  const { allocatedId } = route?.params?.item;

  console.log(allocatedId, 'allocatedIdallocatedIdasdf');
  const handleSubmit = async () => {
    const payload =
      screen === 'Pick'
        ? {
            actualPickupTime: toUTCISOString(pickUpDate, pickUpTime),
            notes: notes || '',
            odometerReading: parseFloat(odometerReading) || 0,
            pickUpFlag: 1,
            loadStatus: 'On Route',
            id: allocatedId,
          }
        : {
            actualDropTime: toUTCISOString(dropOffDate, dropOffTime),
            notes: notes || '',
            odometerReading: parseFloat(odometerReading) || 0,
            dropOffFlag: 1,
            loadStatus: 'Completed',
            id: allocatedId,
          };

    try {
      if (screen === 'Pick') {
        await fetchPickUpDataFn(payload);
      } else if (screen === 'Drop') {
        await fetchDropOffDataFn(payload);
      }

      // navigation.navigate('TripSummary');
    } catch (error) {
      console.error('Error submitting data:', error);
    }
  };

  // Example API calls
  const fetchPickUpDataFn = async payload => {
    setLoading(true);
    fetchPickUpData(payload, Auth?.initialtoken);
    console.log('Sending PickUp payload:', payload);
    // return await api.post('/pickup', payload);
  };

  const fetchDropOffDataFn = async payload => {
    setLoading(true);
    fetchDropOffData(payload, Auth?.initialtoken);
    console.log('Sending DropOff payload:', payload);
    // return await api.post('/dropoff', payload);
  };
  const toUTCISOString = (date, time) => {
    if (!date || !time) return null;
    const merged = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      time.getHours(),
      time.getMinutes(),
      time.getSeconds(),
    );
    return merged.toISOString(); // Example: 2025-08-12T11:30:00Z
  };
  // Formatters
  const formatDate = date =>
    date
      ? `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1)
          .toString()
          .padStart(2, '0')}/${date.getFullYear()}`
      : 'mm/dd';
  const formatTime = date =>
    date
      ? date.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      : 'hh:mm am';
  useEffect(() => {
    if (Home?.isDropUp === true && loading) {
      // Set a global flag to indicate we want to switch to ongoing tab
      setTimeout(() => {
        global.switchToOngoingTab = true;
        navigation.navigate('Dashboard', { fromLoadDetails: true });
      }, 3000);
      setLoading(false);

      console.log(Home?.dropOffData, 'dropOffDataSuccess');
    } else if (Home?.isDropUp === false && !loading) {
      console.log(Home?.dropOffData, 'dropOffDataFail');
      // ToastMessage.error(Home?.dropOffmessage);
      setLoading(false);
    }
  }, [Home?.isDropUp]);
  useEffect(() => {
    if (Home?.isPickUp === true && loading) {
      setTimeout(() => {
        global.switchToOngoingTab = true;
        navigation.navigate('Dashboard', { fromLoadDetails: true });
      }, 3000);
      setLoading(false);
      setShowSuccessMessage(true);

      console.log(Home?.pickupData, 'pickupDataSuccess');
    } else if (Home?.isPickUp === false && !loading) {
      console.log(Home?.pickupData, 'pickupDataFail');
      // ToastMessage.error(Home?.pickupmessage);
      setLoading(false);
    }
  }, [Home?.isPickUp]);
  return (
    <RootView loading={loading}>
      <Header title={CONST.LOAD_DETAILS.TITLE} />
      <ScrollView contentContainerStyle={styles.container}>
        {!showSuccessMessage && (
          <Text style={styles.route}>{CONST.LOAD_DETAILS.ROUTE_TITLE}</Text>
        )}

        {/* Success Message */}
        {showSuccessMessage && (
          <View style={styles.successMessage}>
            <View style={styles.successIcon}>
              {/* <Text style={styles.checkmark}>✓</Text> */}
              <Image source={IMAGES.TICK} style={styles.checkmark} />
            </View>
            <View style={styles.successTextContainer}>
              <Text style={styles.successTitle}>{CONST.HOME.SUCCESSTITLE}</Text>
              <Text style={styles.successSubtitle}>
                {CONST.HOME.SUCCESSTEXT}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.cardContainer}>
          {/* Common: Customer Name */}
          <Text style={styles.label}>
            {CONST.LOAD_DETAILS.CUSTOMER_NAME_LABEL}
          </Text>
          <TextInput
            placeholderTextColor={COLORS.BUTTONGRAY}
            style={styles.input}
            value={
              route?.params?.item?.customer
                ? route.params.item.customer.trim()
                : 'Not available'
            }
            editable={false}
            placeholder="Not Available"
          />

          {/* Common: Cargo Type */}
          <Text style={styles.label}>
            {CONST.LOAD_DETAILS.CARGO_TYPE_LABEL}
          </Text>
          <CustomDropdown
            open={cargoTypeOpen}
            value={cargoType}
            items={cargoTypeItems}
            setOpen={setCargoTypeOpen}
            setValue={setCargoType}
            setItems={setCargoTypeItems}
            placeholder={CONST.LOAD_DETAILS.CARGO_TYPE_PLACEHOLDER}
          />

          {/* Pick-Up Section */}
          {screen === 'Pick' && (
            <>
              <Text style={styles.label}>
                {CONST.LOAD_DETAILS.PICK_UP_POINT_LABEL}
              </Text>
              <TextInput
                placeholderTextColor={COLORS.BUTTONGRAY}
                style={styles.input}
                value={route?.params?.item?.pickup[0] ?? ''}
                placeholder={CONST.LOAD_DETAILS.PICK_UP_POINT_PLACEHOLDER}
              />

              <View style={styles.row}>
                <View style={styles.halfInputWrap}>
                  <Text style={styles.label}>
                    {CONST.LOAD_DETAILS.PICK_UP_DATE_LABEL}
                  </Text>
                  <TouchableOpacity
                    style={styles.iconInputRow}
                    activeOpacity={0.7}
                    onPress={() => setShowPickUpDatePicker(true)}
                  >
                    <Text style={styles.iconInputText}>
                      {formatDate(pickUpDate)}
                    </Text>
                    <Image
                      source={IMAGES.CALENDAR}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                  {showPickUpDatePicker && (
                    <DateTimePicker
                      value={pickUpDate || new Date()}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      onChange={(event, selectedDate) => {
                        setShowPickUpDatePicker(false);
                        if (selectedDate) setPickUpDate(selectedDate);
                      }}
                    />
                  )}
                  <Text style={{ fontSize: Matrics.ms(10), top: 5 }}>
                    Planned PickUp Date: {route?.params?.item?.pickupdt}
                  </Text>
                </View>

                <View style={styles.halfInputWrap}>
                  <Text style={styles.label}>
                    {CONST.LOAD_DETAILS.PICK_UP_TIME_LABEL}
                  </Text>
                  <TouchableOpacity
                    style={styles.iconInputRow}
                    activeOpacity={0.7}
                    onPress={() => setShowPickUpTimePicker(true)}
                  >
                    <Text style={styles.iconInputText}>
                      {formatTime(pickUpTime)}
                    </Text>
                    <Image
                      source={IMAGES.TIME}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                  {showPickUpTimePicker && (
                    <DateTimePicker
                      value={pickUpTime || new Date()}
                      mode="time"
                      is24Hour={false}
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      onChange={(event, selectedDate) => {
                        setShowPickUpTimePicker(false);
                        if (selectedDate) setPickUpTime(selectedDate);
                      }}
                    />
                  )}
                </View>
              </View>
            </>
          )}

          {/* Drop-Off Section */}
          {screen === 'Drop' && (
            <>
              <Text style={styles.label}>
                {CONST.LOAD_DETAILS.DROP_OFF_POINT_LABEL}
              </Text>
              <TextInput
                placeholderTextColor={COLORS.BUTTONGRAY}
                style={styles.input}
                value={route?.params?.item?.drop[0] ?? ''}
                placeholder={CONST.LOAD_DETAILS.DROP_OFF_POINT_PLACEHOLDER}
              />

              <View style={styles.row}>
                <View style={styles.halfInputWrap}>
                  <Text style={styles.label}>
                    {CONST.LOAD_DETAILS.DROP_OFF_DATE_LABEL}
                  </Text>
                  <TouchableOpacity
                    style={styles.iconInputRow}
                    activeOpacity={0.7}
                    onPress={() => setShowDropOffDatePicker(true)}
                  >
                    <Text style={styles.iconInputText}>
                      {formatDate(dropOffDate)}
                    </Text>
                    <Image
                      source={IMAGES.CALENDAR}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                  {showDropOffDatePicker && (
                    <DateTimePicker
                      value={dropOffDate || new Date()}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      onChange={(event, selectedDate) => {
                        setShowDropOffDatePicker(false);
                        if (selectedDate) setDropOffDate(selectedDate);
                      }}
                    />
                  )}
                  <Text style={{ fontSize: Matrics.ms(10), top: 5 }}>
                    Planned DropOff Date: {route?.params?.item?.dropoffdt}
                  </Text>
                </View>

                <View style={styles.halfInputWrap}>
                  <Text style={styles.label}>
                    {CONST.LOAD_DETAILS.DROP_OFF_TIME_LABEL}
                  </Text>
                  <TouchableOpacity
                    style={styles.iconInputRow}
                    activeOpacity={0.7}
                    onPress={() => setShowDropOffTimePicker(true)}
                  >
                    <Text style={styles.iconInputText}>
                      {formatTime(dropOffTime)}
                    </Text>
                    <Image
                      source={IMAGES.TIME}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                  {showDropOffTimePicker && (
                    <DateTimePicker
                      value={dropOffTime || new Date()}
                      mode="time"
                      is24Hour={false}
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      onChange={(event, selectedDate) => {
                        setShowDropOffTimePicker(false);
                        if (selectedDate) setDropOffTime(selectedDate);
                      }}
                    />
                  )}
                </View>
              </View>
            </>
          )}
          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter notes"
            placeholderTextColor={COLORS.BUTTONGRAY}
            value={notes}
            onChangeText={setNotes}
          />

          <Text style={styles.label}>Odometer Reading</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            placeholderTextColor={COLORS.BUTTONGRAY}
            keyboardType="numeric"
            value={odometerReading}
            onChangeText={setOdometerReading}
          />
        </View>
      </ScrollView>
      <Button
        label={CONST.LOAD_DETAILS.SUBMIT_BUTTON}
        labelStyles={styles.submitText}
        customButtonStyle={{
          backgroundColor: COLORS.BLACK,
          borderRadius: Matrics.ms(5),
          marginVertical: Matrics.ms(20),
        }}
        width="90%"
        onPress={handleSubmit}
      />
    </RootView>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: COLORS.CARD_BACKGROUND,
    margin: Matrics.ms(20),
  },
  route: {
    fontWeight: 'bold',
    marginBottom: Matrics.ms(10),
  },
  label: {
    fontWeight: 'bold',
    marginTop: Matrics.ms(10),
    color: COLORS.GRADIENT1,
  },
  cardContainer: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: Matrics.ms(15),
    padding: Matrics.ms(10),
    //   shadowColor: '#000',
    //   shadowOffset: { width: 0, height: 2 },
    //   shadowOpacity: 0.1,
    //   shadowRadius: 4,
    //   elevation: 3, // for Android shadow
    marginBottom: Matrics.ms20,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    borderRadius: Matrics.ms(5),
    padding: Matrics.ms(10),
    marginTop: Matrics.ms(5),
    paddingLeft: 12,
    backgroundColor: COLORS.CARD_BACKGROUND,
  },
  dropdown: {
    marginTop: Matrics.ms(5),
    borderColor: COLORS.border,
  },
  textArea: {
    height: Matrics.ms(80),
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInputWrap: {
    width: '48%',
  },
  submitBtn: {
    marginTop: Matrics.ms(20),
    backgroundColor: COLORS.BLACK,
    padding: Matrics.ms15,
    borderRadius: Matrics.ms(10),
    alignItems: 'center',
  },
  submitText: {
    color: COLORS.CARD_BACKGROUND,
    fontWeight: '400',
    fontSize: Typography.fontSizes.fs16,
  },
  iconInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GRAY,
    borderRadius: Matrics.ms(5),
    paddingVertical: Matrics.ms(10),
    paddingLeft: Matrics.ms(10),
    paddingRight: Matrics.ms(8),
    marginTop: Matrics.ms(5),
    backgroundColor: COLORS.CARD_BACKGROUND,
  },
  icon: {
    width: Matrics.ms(18),
    height: Matrics.ms(18),
    resizeMode: 'contain',
    tintColor: COLORS.GRADIENT1,
  },
  iconInputText: {
    color: COLORS.BUTTONGRAY,
    fontSize: Typography.fontSizes.fs14,
  },
  // Success Message Styles
  successMessage: {
    flexDirection: 'row',
    backgroundColor: '#E8F5E8',
    borderRadius: Matrics.ms(8),
    padding: Matrics.ms(12),
    marginBottom: Matrics.ms(16),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#919EAB1F',
  },
  successIcon: {
    width: Matrics.ms(24),
    height: Matrics.ms(24),
    borderRadius: Matrics.ms(12),
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Matrics.ms(12),
  },
  checkmark: {
    width: Matrics.ms(28),
    height: Matrics.ms(28),
    resizeMode: 'contain',
  },
  successTextContainer: {
    flex: 1,
  },
  successTitle: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '400',
    color: COLORS.GRADIENT2,
    marginBottom: Matrics.ms(2),
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '400',
    color: COLORS.GRADIENT2,
    marginBottom: Matrics.ms(2),
    textAlign: 'center',
  },
});

export default LoadDetails;
