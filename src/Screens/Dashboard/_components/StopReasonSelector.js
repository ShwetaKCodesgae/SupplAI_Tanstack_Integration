import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
  Image,
  Animated,
  Easing,
} from 'react-native';
import { COLORS, Typography, IMAGES } from '../../../Config';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const StopReasonSelector = ({ visible, onClose, onSelectReason }) => {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Animate in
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
      // Reset for next time
      slideAnim.setValue(0);
      opacityAnim.setValue(0);
    }
  }, [visible]);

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

  const stopOptions = [
    {
      id: 'fuel',
      title: 'Fuel',
      icon: IMAGES.FUEL,
      backgroundColor: 'rgba(255, 134.59, 155.21, 0.16)',
      textColor: '#F43F5E',
      fontSize: 14,
    },
    {
      id: 'sleep',
      title: 'Sleep',
      icon: IMAGES.SLEEP,
      backgroundColor: '#FFF6D9',
      textColor: '#FBBC05',
      fontSize: 11,
    },
    {
      id: 'food',
      title: 'Food',
      icon: IMAGES.FOODSTOP,
      backgroundColor: '#DFFFE7',
      textColor: '#34A853',
      fontSize: 11,
    },
    {
      id: 'other',
      title: 'Other',
      icon: IMAGES.OTHERSTOP,
      backgroundColor: 'rgba(165.62, 165.62, 165.62, 0.12)',
      textColor: '#3F3F46',
      fontSize: 11,
    },
  ];

  const handleReasonSelect = reason => {
    // Smooth animation out before calling parent
    animateOut(() => {
      onSelectReason(reason);
    });
  };

  const handleClose = () => {
    animateOut(() => {
      onClose();
    });
  };

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [500, 0],
  });
  const insets = useSafeAreaInsets();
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
              // bottom: insets.bottom,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>What's the reason of stopping</Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Stop Reason Options */}
          <View style={styles.optionsContainer}>
            {/* First Row */}
            <View style={styles.row}>
              <TouchableOpacity
                style={[
                  styles.optionCard,
                  { backgroundColor: stopOptions[0].backgroundColor },
                ]}
                onPress={() => handleReasonSelect(stopOptions[0])}
              >
                <View style={styles.optionContent}>
                  <View style={styles.iconContainer}>
                    <Image
                      source={stopOptions[0].icon}
                      style={styles.optionIcon}
                    />
                  </View>
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: stopOptions[0].textColor,
                        fontSize: stopOptions[0].fontSize,
                      },
                    ]}
                  >
                    {stopOptions[0].title}
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.optionCard,
                  { backgroundColor: stopOptions[1].backgroundColor },
                ]}
                onPress={() => handleReasonSelect(stopOptions[1])}
              >
                <View style={styles.optionContent}>
                  <View style={styles.iconContainer}>
                    <Image
                      source={stopOptions[1].icon}
                      style={styles.optionIcon}
                    />
                  </View>
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: stopOptions[1].textColor,
                        fontSize: stopOptions[1].fontSize,
                      },
                    ]}
                  >
                    {stopOptions[1].title}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Second Row */}
            <View style={styles.row}>
              <TouchableOpacity
                style={[
                  styles.optionCard,
                  { backgroundColor: stopOptions[2].backgroundColor },
                ]}
                onPress={() => handleReasonSelect(stopOptions[2])}
              >
                <View style={styles.optionContent}>
                  <View style={styles.iconContainer}>
                    <Image
                      source={stopOptions[2].icon}
                      style={styles.optionIcon}
                    />
                  </View>
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: stopOptions[2].textColor,
                        fontSize: stopOptions[2].fontSize,
                      },
                    ]}
                  >
                    {stopOptions[2].title}
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.optionCard,
                  { backgroundColor: stopOptions[3].backgroundColor },
                ]}
                onPress={() => handleReasonSelect(stopOptions[3])}
              >
                <View style={styles.optionContent}>
                  <View style={styles.iconContainer}>
                    <Image
                      source={stopOptions[3].icon}
                      style={styles.optionIcon}
                    />
                  </View>
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: stopOptions[3].textColor,
                        fontSize: stopOptions[3].fontSize,
                      },
                    ]}
                  >
                    {stopOptions[3].title}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Cancel Button */}
          <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
            <Text style={styles.cancelText}>Cancel</Text>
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
    // height: 414,
    backgroundColor: 'white',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 0.05,
    shadowRadius: 50,
    elevation: 10,
    padding: 26,
    paddingTop: 29,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 39,
  },
  title: {
    color: 'black',
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 20,
    flex: 1,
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
  optionsContainer: {
    gap: 21,
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 19.82,
  },
  optionCard: {
    flex: 1,
    height: 122,
    borderRadius: 11.33,
    paddingVertical: 22.19,
    paddingHorizontal: 38.59,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5.79,
  },
  iconContainer: {
    width: 55.24,
    height: 43.91,
    borderRadius: 5.36,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 5.36,
    paddingHorizontal: 18.41,
  },
  optionIcon: {
    width: 26.42,
    height: 26.42,
    resizeMode: 'contain',
  },
  optionText: {
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 14.16,
  },
  cancelButton: {
    // width: '100%',
    height: 45,
    backgroundColor: '#FF3E4A',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    // alignSelf: 'center',
  },
  cancelText: {
    textAlign: 'center',
    color: COLORS.CARD_BACKGROUND,
    fontSize: 20,
    fontWeight: '700',
    // lineHeight: 12.23,
  },
});

export default StopReasonSelector;
