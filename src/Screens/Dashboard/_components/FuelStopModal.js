import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
  TextInput,
  Alert,
  Animated,
  Easing,
  Platform,
} from 'react-native';
import { COLORS, Matrics, Typography } from '../../../Config';

const { width } = Dimensions.get('window');

const FuelStopModal = ({
  visible,
  onClose,
  onSubmit,
  stopType = 'fuel',
  journeyData = {},
  timerLogId = null,
}) => {
  const [cost, setCost] = useState('');
  const [quantity, setQuantity] = useState('');
  const [restaurantLocation, setRestaurantLocation] = useState('');
  const [note, setNote] = useState('');
  const [reasonForStop, setReasonForStop] = useState('');

  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  // Local timer state (no API calls, just for display)
  const [timerStartTime, setTimerStartTime] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const intervalRef = useRef(null);

  // Handle modal visibility and animations
  useEffect(() => {
    if (visible) {
      // Reset form
      setCost('');
      setQuantity('');
      setRestaurantLocation('')
      setNote('')
      setReasonForStop('')
      // Timer is already started in Home.js when reason is selected
      // Sync with backend timer if timerLogId exists (reopening from widget)
      console.log('🎯 FuelStopModal opened for:', stopType);

      if (timerLogId && journeyData?.startTime) {
        // Reopening from floating widget - sync with backend timer
        const backendStartTime = new Date(journeyData.startTime);
        setTimerStartTime(backendStartTime);

        // Calculate current elapsed time from backend
        const now = new Date();
        const initialElapsed = Math.floor((now - backendStartTime) / 1000);
        setElapsedSeconds(initialElapsed);

        console.log('🔄 Synced with backend timer:', {
          startTime: backendStartTime,
          elapsedSeconds: initialElapsed,
        });

        // Start interval from backend start time
        intervalRef.current = setInterval(() => {
          const currentTime = new Date();
          const elapsed = Math.floor((currentTime - backendStartTime) / 1000);
          setElapsedSeconds(elapsed);
        }, 1000);
      } else {
        // First time opening - start new local timer
        const startTime = new Date();
        setTimerStartTime(startTime);
        setElapsedSeconds(0);

        // Start local timer interval for display
        intervalRef.current = setInterval(() => {
          const now = new Date();
          const elapsed = Math.floor((now - startTime) / 1000);
          setElapsedSeconds(elapsed);
        }, 1000);

        console.log('⏰ New local timer started for modal display');
      }

      // Animate in with slight delay for smooth transition from previous modal
      setTimeout(() => {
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
      }, 50);
    } else {
      // Reset animations for next time
      slideAnim.setValue(0);
      opacityAnim.setValue(0);

      // Clear timer interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setTimerStartTime(null);
      setElapsedSeconds(0);
    }
  }, [visible, stopType]);

  // Format local timer display
  const formatTime = seconds => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: secs.toString().padStart(2, '0'),
      formatted: `${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`,
    };
  };

  const timeDisplay = formatTime(elapsedSeconds);

  const animateOut = callback => {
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
    ]).start(callback);
  };

  const getTitle = () => {
    switch (stopType) {
      case 'fuel':
        return 'Fuel Stop';
      case 'sleep':
        return 'Sleep Stop';
      case 'food':
        return 'Food Stop';
      case 'other':
        return 'Other Stop';
      default:
        return 'Stop';
    }
  };

  const handleSubmit = async () => {
    // Validate required fields based on stop type
    let validationErrors = [];
    
    switch (stopType) {
      case 'fuel':
        if (!cost.trim()) validationErrors.push('Cost is required');
        if (!quantity.trim()) validationErrors.push('Quantity is required');
        break;
      case 'sleep':
        // Note is optional for sleep
        break;
      case 'food':
        if (!restaurantLocation.trim()) validationErrors.push('Restaurant/Location is required');
        break;
      case 'other':
        if (!reasonForStop.trim()) validationErrors.push('Reason for stop is required');
        break;
    }
    
    if (validationErrors.length > 0) {
      Alert.alert('Required Fields', validationErrors.join('\n'));
      return;
    }

    try {
      // Prepare submit data (timer stop will be handled by Home.js)
      const submitData = {
        stopType,
        cost: parseFloat(cost) || 0,
        quantity: parseFloat(quantity) || 0,
        restaurantLocation: restaurantLocation.trim(),
        note: note.trim(),
        reasonForStop: reasonForStop.trim(),
        duration: elapsedSeconds,
        formattedDuration: timeDisplay.formatted,
        timestamp: new Date().toISOString(),
        elapsedSeconds: elapsedSeconds,
      };

      console.log('📤 Submitting stop data:', submitData);
      animateOut(() => {
        onSubmit(submitData);
      });
    } catch (error) {
      console.error('❌ Failed to submit stop data:', error);
      Alert.alert('Error', `Failed to submit data: ${error.message}`);
    }
  };

  const handleClose = () => {
    // Just close modal, don't stop timer (it continues in background)
    animateOut(() => {
      onClose();
    });
  };

  const renderFormFields = () => {
    switch (stopType) {
      case 'fuel':
        return (
          <>
            {/* Cost Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Cost *</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={cost}
                  onChangeText={setCost}
                  placeholder="0.00"
                  placeholderTextColor="#71717A"
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            {/* Quantity Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Quantity *</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={quantity}
                  onChangeText={setQuantity}
                  placeholder="0.00"
                  placeholderTextColor="#71717A"
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            {/* Upload Receipt Section */}
            <View style={styles.uploadSection}>
              <Text style={styles.fieldLabel}>Upload Receipt (Optional)</Text>
              <TouchableOpacity style={styles.uploadContainer}>
                <View style={styles.uploadIcon}>
                  <Text style={styles.uploadIconText}>📎</Text>
                </View>
                <Text style={styles.uploadText}>Click to upload receipt</Text>
              </TouchableOpacity>
            </View>
          </>
        );

      case 'sleep':
        return (
          <View style={styles.fieldContainer}>
            <Text style={styles.fieldLabel}>Note (Optional)</Text>
            <View style={styles.textAreaContainer}>
              <TextInput
                style={styles.textArea}
                value={note}
                onChangeText={setNote}
                placeholder="Any additional notes about your sleep..."
                placeholderTextColor="#71717A"
                multiline
                numberOfLines={4}
              />
            </View>
          </View>
        );

      case 'food':
        return (
          <>
            {/* Restaurant/Location Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Restaurant/Location (Optional) *</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={restaurantLocation}
                  onChangeText={setRestaurantLocation}
                  placeholder="e.g., McDonald's, Truck Stop Diner"
                  placeholderTextColor="#71717A"
                />
              </View>
            </View>

            {/* Note Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Note (Optional)</Text>
              <View style={styles.textAreaContainer}>
                <TextInput
                  style={styles.textArea}
                  value={note}
                  onChangeText={setNote}
                  placeholder="Any additional notes about your meal..."
                  placeholderTextColor="#71717A"
                  multiline
                  numberOfLines={4}
                />
              </View>
            </View>
          </>
        );

      case 'other':
        return (
          <>
            {/* Reason for Stop Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Reason for stop *</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={reasonForStop}
                  onChangeText={setReasonForStop}
                  placeholder="e.g., McDonald's, Truck Stop Diner"
                  placeholderTextColor="#71717A"
                />
              </View>
            </View>

            {/* Description Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Description (Optional)</Text>
              <View style={styles.textAreaContainer}>
                <TextInput
                  style={styles.textArea}
                  value={note}
                  onChangeText={setNote}
                  placeholder="Any additional notes about your meal..."
                  placeholderTextColor="#71717A"
                  multiline
                  numberOfLines={4}
                />
              </View>
            </View>
          </>
        );

      default:
        return null;
    }
  };

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [600, 0],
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
          style={[
            styles.modalContainer,
            {
              transform: [{ translateY }],
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={{ flex: 0.2 }}></View>
            <View style={{ flex: 0.6, alignItems: 'center' }}>
              <Text style={styles.title}>{getTitle()}</Text>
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

          {/* Timer Display */}
          <View style={styles.timerContainer}>
            <View style={styles.timerDisplay}>
              <View style={styles.timerRow}>
                <Text style={styles.timerText}>{timeDisplay.hours}</Text>
                <Text style={styles.timerText}>:{timeDisplay.minutes}:</Text>
                  <Text style={styles.timerText}>{timeDisplay.seconds}</Text>
              </View>
            </View>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            {renderFormFields()}

            {/* Submit Button */}
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
            >
              <Text style={styles.submitText}>Submit</Text>
            </TouchableOpacity>
          </View>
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
    maxWidth: 411,
    backgroundColor: 'white',
    borderTopLeftRadius: 27,
    borderTopRightRadius: 27,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.10)',
    shadowColor: '#000',
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 0.05,
    shadowRadius: 50,
    elevation: 10,
    padding: 28,
    paddingTop: 12,
    // marginBottom: Platform.OS === 'ios' ? 90 : 70, // Add bottom margin for navigation
    maxHeight: '85%', // Limit height so it doesn't go off-screen
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  title: {
    color: 'black',
    fontSize: 24,
    fontWeight: '500',
    // lineHeight: 20,
  },
  closeButton: {
    // position: 'absolute',
    // right: 0,
    // top: -5,
    width: 24,
    height: 24,
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 18,
    color: '#18181B',
    fontWeight: 'bold',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  timerDisplay: {
    width: 301,
    height: 54,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.10)',
    shadowColor: '#000',
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 0.05,
    shadowRadius: 50,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    color: 'black',
    fontSize: 20.1,
    fontFamily: 'Poppins',
    fontWeight: '700',
    textAlign: 'center',
  },
  secondsContainer: {
    position: 'relative',
    overflow: 'hidden',
    width: 25.13,
    height: 25.13,
  },
  formContainer: {
    gap: 20,
  },
  fieldContainer: {
    gap: 10,
  },
  fieldLabel: {
    color: '#18181B',
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 16,
  },
  inputContainer: {
    height: Matrics.ms(45),
    paddingHorizontal: 8,
    // paddingVertical: 4,
    backgroundColor: 'white',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  input: {
    flex: 1,
    color: '#71717A',
    fontSize: 14,
    fontWeight: '400',
    // lineHeight: 20,
  },
  uploadSection: {
    gap: 10,
  },
  uploadContainer: {
    height: 65,
    backgroundColor: 'white',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#71717A',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 17,
  },
  uploadIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadIconText: {
    fontSize: 18,
    color: '#71717A',
  },
  uploadText: {
    color: '#3F3F46',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 16,
    textAlign: 'center',
  },
  submitButton: {
    height: Matrics.ms(45),
    backgroundColor: '#18181B',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 21.19,
    paddingVertical: 8.24,
    marginTop: 10,
  },
  submitText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    // lineHeight: 18.84,
  },
  textAreaContainer: {
    minHeight: Matrics.ms(80),
    paddingHorizontal: 8,
    // paddingVertical: 12,
    backgroundColor: 'white',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  textArea: {
    flex: 1,
    color: '#71717A',
    fontSize: 14,
    fontWeight: '400',
    textAlignVertical: 'top',
  },
});

export default FuelStopModal;
