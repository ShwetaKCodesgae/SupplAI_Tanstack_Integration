// import React, { useState, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Modal,
//   TouchableOpacity,
//   TextInput,
//   Animated,
//   Easing,
//   Dimensions,
//   Image,
//   Alert,
// } from 'react-native';
// import { COLORS, IMAGES } from '../../../Config';

// const { width } = Dimensions.get('window');

// const PickupDropModal = ({ visible, onClose, onSubmit, selectedStop }) => {
//   const [customerName, setCustomerName] = useState('');
//   const [location, setLocation] = useState('');
//   const [pickupDate, setPickupDate] = useState('');
//   const [pickupTime, setPickupTime] = useState('');

//   const slideAnim = useRef(new Animated.Value(0)).current;
//   const opacityAnim = useRef(new Animated.Value(0)).current;

//   // Handle modal visibility and animations
//   useEffect(() => {
//     if (visible) {
//       // Pre-fill data from selectedStop
//       if (selectedStop) {
//         setLocation(selectedStop.location || '');
//         // Format date and time from selectedStop.time
//         if (selectedStop.time) {
//           const date = new Date(selectedStop.time);
//           setPickupDate(date.toLocaleDateString('en-GB'));
//           setPickupTime(date.toLocaleTimeString('en-GB', {
//             hour: '2-digit',
//             minute: '2-digit',
//             second: '2-digit',
//             hour12: false
//           }));
//         }
//       }

//       // Animate in
//       Animated.parallel([
//         Animated.timing(opacityAnim, {
//           toValue: 1,
//           duration: 300,
//           easing: Easing.out(Easing.quad),
//           useNativeDriver: true,
//         }),
//         Animated.timing(slideAnim, {
//           toValue: 1,
//           duration: 350,
//           easing: Easing.out(Easing.cubic),
//           useNativeDriver: true,
//         }),
//       ]).start();
//     } else {
//       // Reset for next time
//       slideAnim.setValue(0);
//       opacityAnim.setValue(0);

//       // Clear form
//       setCustomerName('');
//       setLocation('');
//       setPickupDate('');
//       setPickupTime('');
//     }
//   }, [visible, selectedStop]);

//   const animateOut = (callback) => {
//     Animated.parallel([
//       Animated.timing(opacityAnim, {
//         toValue: 0,
//         duration: 250,
//         easing: Easing.in(Easing.quad),
//         useNativeDriver: true,
//       }),
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 300,
//         easing: Easing.in(Easing.cubic),
//         useNativeDriver: true,
//       }),
//     ]).start(callback);
//   };

//   const handleSubmit = () => {
//     // Validate required fields
//     if (!customerName.trim() || !location.trim() || !pickupDate.trim() || !pickupTime.trim()) {
//       Alert.alert('Required Fields', 'Please fill in all fields.');
//       return;
//     }

//     const submitData = {
//       customerName: customerName.trim(),
//       location: location.trim(),
//       pickupDate: pickupDate.trim(),
//       pickupTime: pickupTime.trim(),
//       allocatedId: selectedStop?.allocatedId,
//       actionType: selectedStop?.actionType,
//       timestamp: new Date().toISOString(),
//     };

//     console.log('📤 Submitting pickup/drop data:', submitData);
//     animateOut(() => {
//       onSubmit(submitData);
//     });
//   };

//   const handleClose = () => {
//     animateOut(() => {
//       onClose();
//     });
//   };

//   const translateY = slideAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: [500, 0],
//   });

//   return (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="none"
//       onRequestClose={handleClose}
//     >
//       <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
//         <Animated.View
//           style={[
//             styles.modalContainer,
//             {
//               transform: [{ translateY }],
//             }
//           ]}
//         >
//           {/* Header */}
//           <View style={styles.header}>
//             <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
//               <Text style={styles.closeIcon}>✕</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Form Content */}
//           <View style={styles.formContainer}>
//             {/* Customer Name Field */}
//             <View style={styles.fieldContainer}>
//               <Text style={styles.fieldLabel}>Customer Name</Text>
//               <TextInput
//                 style={styles.textInput}
//                 value={customerName}
//                 onChangeText={setCustomerName}
//                 placeholder="John"
//                 placeholderTextColor="#71717A"
//               />
//             </View>

//             {/* Location Field */}
//             <View style={styles.fieldContainer}>
//               <Text style={styles.fieldLabel}>Location</Text>
//               <TextInput
//                 style={styles.textInput}
//                 value={location}
//                 onChangeText={setLocation}
//                 placeholder="Enter location"
//                 placeholderTextColor="#71717A"
//                 editable={false} // Pre-filled from timeline
//               />
//             </View>

//             {/* Date and Time Row */}
//             <View style={styles.dateTimeRow}>
//               {/* Pickup Date */}
//               <View style={styles.halfFieldContainer}>
//                 <Text style={styles.fieldLabel}>Pick Up Date</Text>
//                 <View style={styles.dateTimeInput}>
//                   <TextInput
//                     style={styles.dateTimeText}
//                     value={pickupDate}
//                     onChangeText={setPickupDate}
//                     placeholder="21/08/2025"
//                     placeholderTextColor="#71717A"
//                     editable={false} // Pre-filled from timeline
//                   />
//                   <Image source={IMAGES.CALENDAR} style={styles.inputIcon} />
//                 </View>
//               </View>

//               {/* Pickup Time */}
//               <View style={styles.halfFieldContainer}>
//                 <Text style={styles.fieldLabel}>Pick Up Time</Text>
//                 <View style={styles.dateTimeInput}>
//                   <TextInput
//                     style={styles.dateTimeText}
//                     value={pickupTime}
//                     onChangeText={setPickupTime}
//                     placeholder="19:50:00"
//                     placeholderTextColor="#71717A"
//                     editable={false} // Pre-filled from timeline
//                   />
//                   <Image source={IMAGES.TIME} style={styles.inputIcon} />
//                 </View>
//               </View>
//             </View>
//           </View>

//           {/* Submit Button */}
//           <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//             <Text style={styles.submitText}>Submit</Text>
//           </TouchableOpacity>
//         </Animated.View>
//       </Animated.View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.65)',
//     justifyContent: 'flex-end',
//     alignItems: 'center',
//   },
//   modalContainer: {
//     width: width * 0.95,
//     maxWidth: 412,
//     backgroundColor: 'white',
//     borderTopLeftRadius: 15,
//     borderTopRightRadius: 15,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 6,
//       height: 4,
//     },
//     shadowOpacity: 0.05,
//     shadowRadius: 17,
//     elevation: 10,
//     paddingHorizontal: 35,
//     paddingTop: 25,
//     paddingBottom: 25,
//   },
//   header: {
//     alignItems: 'flex-end',
//     marginBottom: 15,
//   },
//   closeButton: {
//     width: 24,
//     height: 24,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   closeIcon: {
//     fontSize: 18,
//     color: '#18181B',
//     fontWeight: 'bold',
//   },
//   formContainer: {
//     gap: 15,
//     marginBottom: 15,
//   },
//   fieldContainer: {
//     gap: 8,
//   },
//   fieldLabel: {
//     color: '#18181B',
//     fontSize: 16,
//     fontWeight: '600',
//     lineHeight: 16,
//   },
//   textInput: {
//     height: 36,
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     backgroundColor: 'white',
//     borderRadius: 6,
//     borderWidth: 1,
//     borderColor: '#E4E4E7',
//     color: '#71717A',
//     fontSize: 14,
//     fontWeight: '400',
//     lineHeight: 20,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 1,
//   },
//   dateTimeRow: {
//     flexDirection: 'row',
//     gap: 15,
//   },
//   halfFieldContainer: {
//     flex: 1,
//     gap: 8,
//   },
//   dateTimeInput: {
//     height: 36,
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     backgroundColor: 'white',
//     borderRadius: 6,
//     borderWidth: 1,
//     borderColor: '#E4E4E7',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 1,
//   },
//   dateTimeText: {
//     flex: 1,
//     color: '#71717A',
//     fontSize: 14,
//     fontWeight: '400',
//     lineHeight: 20,
//   },
//   inputIcon: {
//     width: 18,
//     height: 18,
//     tintColor: 'rgba(0, 0, 0, 0.50)',
//     resizeMode: 'contain',
//   },
//   submitButton: {
//     height: 45,
//     backgroundColor: '#18181B',
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 21,
//     paddingVertical: 8,
//   },
//   submitText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: '500',
//     lineHeight: 18.84,
//   },
// });

// export default PickupDropModal;

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  Animated,
  Easing,
  Dimensions,
  Image,
  Alert,
  Platform,
} from 'react-native';
import { COLORS, IMAGES, Matrics } from '../../../Config';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get('window');

const PickupDropModal = ({ visible, onClose, onSubmit, selectedStop }) => {
  const [customerName, setCustomerName] = useState('');
  const [location, setLocation] = useState('');
  const [pickupDate, setPickupDate] = useState(new Date());
  const [pickupTime, setPickupTime] = useState(new Date());

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      if (selectedStop) {
        setLocation(selectedStop.location || '');
        if (selectedStop.time) {
          const date = new Date(selectedStop.time);
          setPickupDate(date);
          setPickupTime(date);
        }
      }

      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 1,
          duration: 350,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(0);
      opacityAnim.setValue(0);
      setCustomerName('');
      setLocation('');
      setPickupDate(new Date());
      setPickupTime(new Date());
    }
  }, [visible, selectedStop]);

  const handleSubmit = () => {
    if (!customerName.trim() || !location.trim()) {
      Alert.alert('Required Fields', 'Please fill in all fields.');
      return;
    }

    const submitData = {
      customerName: customerName.trim(),
      location: location.trim(),
      pickupDate: pickupDate.toISOString().split('T')[0],
      pickupTime: pickupTime.toTimeString().split(' ')[0],
      allocatedId: selectedStop?.allocatedId,
      actionType: selectedStop?.actionType,
    };

    console.log('Submitting:', submitData);
    handleClose();
    onSubmit(submitData);
  };

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 250,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => onClose());
  };

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [500, 0],
  });

  const formatDate = date =>
    `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1)
      .toString()
      .padStart(2, '0')}/${date.getFullYear()}`;

  const formatTime = date =>
    date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
        <Animated.View
          style={[styles.modalContainer, { transform: [{ translateY }] }]}
        >
          <View style={styles.header}>
            <View style={{ flex: 0.2 }}></View>

            <View
              style={{
                flex: 0.6,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={[styles.submitText, { color: COLORS.BLACK }]}>
                PickUp
              </Text>
            </View>
            <TouchableOpacity
              style={[
                styles.closeButton,
                { flex: 0.2, alignItems: 'flex-end' },
              ]}
              onPress={handleClose}
            >
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            <Text style={styles.fieldLabel}>Customer Name</Text>
            <TextInput
              style={styles.textInput}
              value={customerName}
              onChangeText={setCustomerName}
              placeholder="John"
            />

            <Text style={styles.fieldLabel}>Location</Text>
            <TextInput
              style={styles.textInput}
              value={location}
              editable={false}
            />

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>Pick Up Date</Text>
                <TouchableOpacity
                  onPress={() => setShowDatePicker(true)}
                  style={[styles.textInput, { marginTop: Matrics.ms(10) }]}
                >
                  <Text>{formatDate(pickupDate)}</Text>
                </TouchableOpacity>
                {showDatePicker && (
                  <DateTimePicker
                    value={pickupDate}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={(e, date) => {
                      setShowDatePicker(false);
                      if (date) setPickupDate(date);
                    }}
                  />
                )}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>Pick Up Time</Text>
                <TouchableOpacity
                  onPress={() => setShowTimePicker(true)}
                  style={[styles.textInput, { marginTop: Matrics.ms(10) }]}
                >
                  <Text>{formatTime(pickupTime)}</Text>
                </TouchableOpacity>
                {showTimePicker && (
                  <DateTimePicker
                    value={pickupTime}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    is24Hour={true}
                    onChange={(e, date) => {
                      setShowTimePicker(false);
                      if (date) setPickupTime(date);
                    }}
                  />
                )}
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.95,
    maxWidth: 412,
    backgroundColor: 'white',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 6,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 17,
    elevation: 10,
    paddingHorizontal: Matrics.ms(25),
    paddingTop: Matrics.ms(25),
    paddingBottom: Matrics.ms(25),
  },
  header: {
    // alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  closeButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    fontSize: 18,
    color: '#18181B',
    fontWeight: 'bold',
  },
  formContainer: {
    gap: 15,
    marginBottom: 15,
  },
  fieldContainer: {
    gap: 8,
  },
  fieldLabel: {
    color: '#18181B',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 16,
  },
  textInput: {
    height: Matrics.ms(36),
    paddingHorizontal: 12,
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    color: '#71717A',
    fontSize: 14,
    fontWeight: '400',
    // lineHeight: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: 15,
  },
  halfFieldContainer: {
    flex: 1,
    gap: 8,
  },
  dateTimeInput: {
    height: 36,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: 'white',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dateTimeText: {
    flex: 1,
    color: '#71717A',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  inputIcon: {
    width: 18,
    height: 18,
    tintColor: 'rgba(0, 0, 0, 0.50)',
    resizeMode: 'contain',
  },
  submitButton: {
    height: 45,
    backgroundColor: '#18181B',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 21,
    paddingVertical: 8,
  },
  submitText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 18.84,
  },
});

export default PickupDropModal;
