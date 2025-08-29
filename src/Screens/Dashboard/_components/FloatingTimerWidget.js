import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
  Image,
} from 'react-native';
import { COLORS, IMAGES } from '../../../Config';

const FloatingTimerWidget = ({ isActive, category, timerData, onPress, onStop }) => {
  // Local timer state for display
  const [elapsedSeconds, setElapsedSeconds] = React.useState(0);
  const intervalRef = React.useRef(null);

  const slideAnim = React.useRef(new Animated.Value(-100)).current;
  const pulseAnim = React.useRef(new Animated.Value(1)).current;

  // Update timer display based on timerData
  useEffect(() => {
    if (isActive && timerData?.startTime) {
      const startTime = new Date(timerData.startTime);
      
      // Calculate initial elapsed time
      const now = new Date();
      const initialElapsed = Math.floor((now - startTime) / 1000);
      setElapsedSeconds(initialElapsed);
      
      // Start interval to update display
      intervalRef.current = setInterval(() => {
        const currentTime = new Date();
        const elapsed = Math.floor((currentTime - startTime) / 1000);
        setElapsedSeconds(elapsed);
      }, 1000);
    } else {
      // Clear interval when not active
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setElapsedSeconds(0);
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timerData]);

  // Format time display
  const getFormattedTime = () => {
    const hours = Math.floor(elapsedSeconds / 3600);
    const minutes = Math.floor((elapsedSeconds % 3600) / 60);
    const seconds = elapsedSeconds % 60;
    
    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
      formatted: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    };
  };

  // Show/hide widget based on timer state
  useEffect(() => {
    if (isActive) {
      // Slide in from top
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();

      // Start pulse animation
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      pulseAnimation.start();

      return () => {
        pulseAnimation.stop();
      };
    } else {
      // Slide out to top
      Animated.spring(slideAnim, {
        toValue: -100,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    }
  }, [isActive]);

  if (!isActive) {
    return null;
  }

  const formatTime = getFormattedTime();
  const categoryIcon = getCategoryIcon(category);
  const categoryColor = getCategoryColor(category);

  const handleWidgetPress = () => {
    if (onPress) {
      onPress();
    }
  };

  const handleStopPress = () => {
    if (onStop) {
      onStop();
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            { translateY: slideAnim },
            { scale: pulseAnim },
          ],
        },
      ]}
    >
      <TouchableOpacity
        style={[styles.widget, { backgroundColor: categoryColor }]}
        onPress={handleWidgetPress}
        activeOpacity={0.8}
      >
        <View style={styles.iconContainer}>
          <Image source={categoryIcon} style={styles.categoryIcon} />
        </View>
        
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>{formatTime?.formatted}</Text>
          <Text style={styles.categoryText}>{category?.toUpperCase()}</Text>
        </View>

        <TouchableOpacity
          style={styles.stopButton}
          onPress={handleStopPress}
          activeOpacity={0.7}
        >
          <Image source={IMAGES.PAUSE} style={styles.stopIcon} />
        </TouchableOpacity>
      </TouchableOpacity>

      {/* Samsung-style background blur effect */}
      <View style={styles.blurBackground} />
    </Animated.View>
  );
};

// Helper functions
const getCategoryIcon = (category) => {
  const icons = {
    fuel: IMAGES.FUEL,
    sleep: IMAGES.SLEEP,
    food: IMAGES.FOODSTOP,
    other: IMAGES.OTHERSTOP
  };
  return icons[category] || IMAGES.TIMER;
};

const getCategoryColor = (category) => {
  const colors = {
    fuel: 'rgba(244, 63, 94, 0.9)',  // Pink/Red
    sleep: 'rgba(251, 188, 5, 0.9)', // Yellow
    food: 'rgba(52, 168, 83, 0.9)',  // Green  
    other: 'rgba(107, 114, 128, 0.9)' // Gray
  };
  return colors[category] || 'rgba(107, 114, 128, 0.9)';
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40, // Account for status bar
    left: 20,
    right: 20,
    zIndex: 9999,
    elevation: 10,
  },
  widget: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    zIndex: -1,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.WHITE,
    resizeMode: 'contain',
  },
  timerContainer: {
    flex: 1,
  },
  timerText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.WHITE,
    fontFamily: Platform.OS === 'ios' ? 'SF Pro Display' : 'Roboto',
    letterSpacing: 0.5,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  stopButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  stopIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.WHITE,
    resizeMode: 'contain',
  },
});

export default FloatingTimerWidget;