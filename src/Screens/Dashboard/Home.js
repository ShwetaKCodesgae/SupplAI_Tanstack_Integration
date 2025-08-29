import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  RefreshControl,
  Alert,
  Modal,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootView } from '../../Components/Common/RootView';
import { COLORS, Typography, IMAGES, Matrics, AppStyles } from '../../Config';
import {
  useOngoingJourneys,
  useUpcomingJourneys,
  useCompletedJourneys,
  useStartJourney,
} from '../../lib/hooks/useJourneys';
import {
  startTimer,
  stopTimer,
  getTimerStatus,
  completeLoad,
  completeJourney,
  getControlRoomLoadLogs,
} from '../../lib/api/journeys';
import StopReasonSelector from './_components/StopReasonSelector';
import FuelStopModal from './_components/FuelStopModal';
import PickupDropModal from './_components/PickupDropModal';
import FloatingTimerWidget from './_components/FloatingTimerWidget';
import HomeCard from './Components/HomeCard';
import {
  QueryClient,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

const Home = ({ navigation, route }) => {
  // Start with upcoming, will switch based on data availability
  const [activeTab, setActiveTab] = useState('upcoming');

  // Get auth data from Redux
  const Auth = useSelector(state => state?.Auth);
  const bearerToken = Auth?.initialtoken;
  const driverName = Auth?.userName || 'John Smith';

  // Console log bearer token for debugging
  console.log('🔑 Bearer Token:', bearerToken);
  console.log('👤 Driver Name:', driverName);

  // Get journey data using TanStack Query
  const {
    data: upcomingData,
    isLoading: upcomingLoading,
    refetch: refetchUpcoming,
  } = useUpcomingJourneys();
  const {
    data: ongoingData,
    isLoading: ongoingLoading,
    refetch: refetchOngoing,
  } = useOngoingJourneys();
  const {
    data: completedData,
    isLoading: completedLoading,
    refetch: refetchCompleted,
  } = useCompletedJourneys();

  // Start journey mutation with success/error handling
  const startJourneyMutation = useStartJourney();

  // Pull to refresh state
  const [refreshing, setRefreshing] = useState(false);

  // Stop reason modal states
  const [showReasonSelector, setShowReasonSelector] = useState(false);
  const [showStopModal, setShowStopModal] = useState(false);
  const [selectedStopType, setSelectedStopType] = useState(null);
const [isAllLoadsCompleted,setAllLoadsCompleted]=useState(false)
  // Debug: Log state changes
  useEffect(() => {
    console.log('🔴 showReasonSelector changed to:', showReasonSelector);
  }, [showReasonSelector]);

  useEffect(() => {
    console.log('🔵 showStopModal changed to:', showStopModal);
  }, [showStopModal]);

  // Update allLoadsCompleted state when ongoingData or completedLoads change
  useEffect(() => {
    if (hasOngoing && ongoingData?.data?.[0]) {
      const ongoingJourney = ongoingData.data[0];
      const totalLoads = ongoingJourney.allocatedLoads?.length || 0;
      const completedCount = completedLoads.size;
      const allLoadsCompleted = totalLoads > 0 && completedCount >= totalLoads;
      setAllLoadsCompleted(allLoadsCompleted);
    } else {
      setAllLoadsCompleted(false);
    }
  }, [hasOngoing, ongoingData, completedLoads]);

  // Handle pause trip button press - Show first modal (reason selector)
  const handlePauseTrip = () => {
    console.log('⏸️ Pause Trip button pressed');
    
    // Check if there's already an active timer
    if (activeTimerData && activeTimerLogId) {
      console.log('⏱️ Active timer found, opening stop modal directly for:', activeTimerData.category);
      setSelectedStopType(activeTimerData.category);
      setShowStopModal(true);
    } else {
      console.log('🔍 No active timer, showing reason selector');
      setShowReasonSelector(true);
    }
  };

  // Prevent multiple timer starts
  const [isStartingTimer, setIsStartingTimer] = useState(false);
  const [activeTimerLogId, setActiveTimerLogId] = useState(null);
  const [activeTimerData, setActiveTimerData] = useState(null);
  const [isCheckingTimerStatus, setIsCheckingTimerStatus] = useState(true);

  // Check for active timer on component mount
  useEffect(() => {
    const checkActiveTimer = async () => {
      try {
        console.log('🔍 Checking for active timer on app start...');
        const response = await getTimerStatus();

        if (response?.status === 'success' && response?.data) {
          const timerData = response.data;
          console.log('✅ Found active timer:', timerData);

          // Restore timer state
          setActiveTimerLogId(timerData.logId);
          setActiveTimerData(timerData);
          setSelectedStopType(timerData.category);

          console.log('🔄 Restored timer state:', {
            logId: timerData.logId,
            category: timerData.category,
            elapsedSeconds: timerData.elapsedSeconds,
          });
        } else {
          console.log('ℹ️ No active timer found');
        }
      } catch (error) {
        console.error('❌ Failed to check timer status:', error);
        // Don't show error to user, just log it
      } finally {
        setIsCheckingTimerStatus(false);
      }
    };

    checkActiveTimer();
  }, []);

  // Fetch control room logs for ongoing journey
  const fetchControlRoomLogs = async journeyId => {
    try {
      console.log('📋 Fetching control room logs for journey:', journeyId);
      const response = await getControlRoomLoadLogs(journeyId);

      if (response?.status === 'success' && response?.data) {
        setControlRoomLogs(response.data);
        console.log(
          `✅ Control room logs loaded: ${response.data.length} logs`,
        );
      }
    } catch (error) {
      console.error('❌ Error fetching control room logs:', error);
    }
  };

  // Load control room logs when ongoing journey data changes
  useEffect(() => {
    const ongoingJourney = ongoingData?.data?.[0];
    if (ongoingJourney?.id) {
      fetchControlRoomLogs(ongoingJourney.id);
    }
  }, [ongoingData]);

  // Handle stop reason selection from first modal
  const handleStopReasonSelected = useCallback(
    async reason => {
      console.log('🔄 Stop reason selected:', reason);

      // Prevent multiple calls
      if (isStartingTimer) {
        console.log(
          '⚠️ Timer start already in progress, ignoring duplicate call',
        );
        return;
      }

      setSelectedStopType(reason.id);
      setShowReasonSelector(false);
      setIsStartingTimer(true);

      // Start timer immediately when reason is selected
      try {
        const ongoingJourney = ongoingData?.data?.[0];
        if (ongoingJourney) {
          const timerData = {
            journeyId: ongoingJourney.id,
            stopType: reason.id,
            fleetNo: 'EX07', // You can get this from journey data or driver info
            comment: `${reason.title} stop started`,
          };

          console.log(timerData, '⏱️ Starting timer for:', reason.title);
          const response = await startTimer(timerData);
          console.log('✅ Timer started successfully:', response);

          // Store the logId and timer data for stopping later
          if (response?.data?.logId) {
            setActiveTimerLogId(response.data.logId);

            // Set timer data with start time for FloatingTimerWidget
            const activeTimer = {
              logId: response.data.logId,
              category: response.data.category || reason.id,
              startTime: response.data.startTime || new Date().toISOString(),
              timerStatus: response.data.timerStatus || 'active',
              elapsedSeconds: response.data.elapsedSeconds || 0,
            };
            setActiveTimerData(activeTimer);

            console.log('💾 Stored timer data:', activeTimer);
          }
        }
      } catch (error) {
        console.error('❌ Failed to start timer:', error);
        console.error('❌ Timer start error details:', {
          message: error.message,
          status: error.status,
          response: error.response,
          reasonSelected: reason,
          ongoingJourney: ongoingJourney,
          timerData: {
            journeyId: ongoingJourney?.id,
            stopType: reason.id,
            fleetNo: 'EX07',
            comment: `${reason.title} stop started`,
          },
          stack: error.stack,
        });
        Alert.alert(
          'Error',
          `Failed to start timer: ${error.message || 'Unknown error'}`,
        );
        setIsStartingTimer(false);
        return;
      }

      setIsStartingTimer(false);

      // Show second modal with timer and form
      setTimeout(() => {
        setShowStopModal(true);
      }, 300); // Small delay for smooth transition
    },
    [isStartingTimer, ongoingData],
  );

  const queryClient = useQueryClient();

  const stopTimerMutation = useMutation({
    mutationFn: stopPayload => stopTimer(activeTimerLogId, stopPayload),
    onSuccess: response => {
      console.log('✅ Timer stopped successfully via mutation:', response);
      // Refresh journeys automatically
      queryClient.invalidateQueries(['journeys', 'ongoing']);
      // Clear local state if needed
      setActiveTimerLogId(null);
      setActiveTimerData(null);
      setSelectedStopType(null);
      setShowStopModal(false);
    },
    onError: error => {
      console.error('❌ Failed to stop timer via mutation:', error);
      Alert.alert(
        'Error',
        `Failed to stop timer: ${error.message || 'Unknown error'}`,
      );
    },
  });

  // Handle form submission from second modal
  const handleStopSubmit = stopData => {
    console.log('🛑 Stop data submitted:', stopData);

    if (!activeTimerLogId) {
      console.error('❌ No active timer logId found');
      Alert.alert('Error', 'No active timer found to stop');
      return;
    }

    // Create comment based on stop type and form data
    let comment = '';
    switch (selectedStopType) {
      case 'fuel':
        comment = `Cost: $${stopData.cost}, Quantity: ${stopData.quantity},`;
        break;
      case 'sleep':
        comment = stopData.note ;
        break;
      case 'food':
        const restaurant = stopData.restaurantLocation || 'Unknown location';
        const foodNote = stopData.note || '';
        comment = `Restaurant/Location: ${restaurant}${foodNote ? `, Note: ${foodNote}` : ''}, `;
        break;
      case 'other':
        const reason = stopData.reasonForStop || 'Unknown reason';
        const description = stopData.note || '';
        comment = `Reason: ${reason}${description ? `,Description: ${description}` : ''}, 
           `;
        break;
      default:
        comment = `Duration: ${stopData.formattedDuration}`;
    }

    const stopPayload = {
      comment: stopData.comment || comment,
      cost: stopData.cost,
      quantity: stopData.quantity,
      duration: stopData.formattedDuration,
    };

    stopTimerMutation.mutate(stopPayload);
  };

  // Handle close modals
  const handleCloseReasonSelector = () => {
    setShowReasonSelector(false);
  };

  const handleCloseStopModal = () => {
    // Allow closing modal while timer continues running
    console.log('📱 Closing stop modal - timer continues in background');
    setShowStopModal(false);
    // Don't clear selectedStopType or activeTimerLogId - timer keeps running
  };

  // Handle stop/pickup press from timeline
  const [showPickupModal, setShowPickupModal] = useState(false);
  const [selectedStop, setSelectedStop] = useState(null);

  // Load completion tracking
  const [completedLoads, setCompletedLoads] = useState(new Set());
  const [isCompletingLoad, setIsCompletingLoad] = useState(false);

  // Control room load logs
  const [controlRoomLogs, setControlRoomLogs] = useState([]);

  // Reason mapping for icons and categories
  const reasonMapping = {
    1: { name: 'Sleep:Single Crew', category: 'DriverOps', icon: IMAGES.SLEEP },
    2: { name: 'ReFuel', category: 'Driver', icon: IMAGES.FUEL },
    3: { name: 'TruckBreakdown', category: 'Vehicle', icon: IMAGES.TRUCK },
    4: { name: 'TrailerBreakdown', category: 'Vehicle', icon: IMAGES.TRUCK },
    5: { name: 'Service', category: 'Vehicle', icon: IMAGES.TRUCK },
    6: { name: 'Food', category: 'Driver', icon: IMAGES.FOODSTOP },
    7: { name: 'unauthorizedStop', category: 'Driver', icon: IMAGES.OTHERSTOP },
    8: { name: 'PrepForDship', category: 'Vehicle', icon: IMAGES.TRUCK },
    9: { name: 'TruckWashing', category: 'Vehicle', icon: IMAGES.TRUCK },
    10: { name: 'TyreBreakdown', category: 'Vehicle', icon: IMAGES.TRUCK },
    11: { name: 'Toilet', category: 'Driver', icon: IMAGES.OTHERSTOP },
    12: {
      name: 'WaitingForDshipToOperate',
      category: 'Planning',
      icon: IMAGES.TIME,
    },
    13: { name: 'Other', category: 'Other', icon: IMAGES.OTHERSTOP },
    14: { name: 'TyreSurvey', category: 'Vehicle', icon: IMAGES.TRUCK },
    15: { name: 'TruckInspection', category: 'Vehicle', icon: IMAGES.TRUCK },
    16: { name: 'Shopping', category: 'Driver', icon: IMAGES.OTHERSTOP },
    17: { name: 'Shower', category: 'Driver', icon: IMAGES.OTHERSTOP },
    18: { name: 'WaitingSecurity', category: 'Other', icon: IMAGES.TIME },
    19: { name: 'TarpFixing', category: 'Vehicle', icon: IMAGES.TRUCK },
    20: { name: 'Greece5thWheel', category: 'Vehicle', icon: IMAGES.TRUCK },
    21: {
      name: 'Sleep:Double Crew',
      category: 'DriverOps',
      icon: IMAGES.SLEEP,
    },
    22: { name: 'ReplaceWindscreen', category: 'Vehicle', icon: IMAGES.TRUCK },
    23: { name: 'Refreshing', category: 'Driver', icon: IMAGES.OTHERSTOP },
    24: { name: 'Beverage', category: 'Driver', icon: IMAGES.FOODSTOP },
    25: { name: 'TarpBreakdown', category: 'Vehicle', icon: IMAGES.TRUCK },
    26: {
      name: 'ToSwapDrivers',
      category: 'DriverOps',
      icon: IMAGES.OTHERSTOP,
    },
    27: { name: 'Roadblock', category: 'Route', icon: IMAGES.OTHERSTOP },
    28: { name: 'WheelAlignment', category: 'Other', icon: IMAGES.TRUCK },
    29: {
      name: 'AccidentBlockingRoad',
      category: 'Route',
      icon: IMAGES.OTHERSTOP,
    },
    30: { name: 'TyreSurvey', category: 'Other', icon: IMAGES.TRUCK },
    31: { name: 'Private', category: 'Driver', icon: IMAGES.OTHERSTOP },
    32: { name: 'MedicalReasons', category: 'Driver', icon: IMAGES.OTHERSTOP },
    33: { name: 'Doctor', category: 'Other', icon: IMAGES.OTHERSTOP },
    34: { name: 'TopUp', category: 'Other', icon: IMAGES.FUEL },
    35: { name: 'Airtime', category: 'Driver', icon: IMAGES.OTHERSTOP },
    36: { name: 'LoadShift', category: 'Other', icon: IMAGES.TRUCK },
    37: { name: 'Truck', category: 'Other', icon: IMAGES.TRUCK },
    38: {
      name: 'Toilet:StomachProblem',
      category: 'Driver',
      icon: IMAGES.OTHERSTOP,
    },
    39: { name: 'SlowTraffic', category: 'Route', icon: IMAGES.OTHERSTOP },
    40: { name: 'Weighbridge', category: 'Route', icon: IMAGES.OTHERSTOP },
  };

  const handleStopPress = (step, actionType) => {
    console.log('🚏 Stop pressed:', { step, actionType });
    setSelectedStop({ ...step, actionType });
    setShowPickupModal(true);
  };

  // Get control room logs for a specific allocated ID
  const getLogsForAllocatedId = allocatedId => {
    return controlRoomLogs.filter(log => log.allocatedId === allocatedId);
  };

  // Render control room log item
  const renderControlRoomLog = (log, index, logsForThisLoad) => {
    console.log(log, 'loglogloglogloglogloglog');
    const reasonInfo = reasonMapping[log.reason] || {
      name: 'Unknown',
      category: 'Other',
      icon: IMAGES.OTHERSTOP,
    };

    const startTime = log.startTime ? new Date(log.startTime) : null;
    const endTime = log.endTime ? new Date(log.endTime) : null;
    const duration =
      endTime && !isNaN(endTime.getTime()) && !isNaN(startTime.getTime())
        ? Math.round((endTime - startTime) / (1000 * 60))
        : null; // minutes

    const isLast = index === logsForThisLoad?.length - 1;

    return (
      <View key={log.logId} style={styles.controlRoomLogItem}>
        {/* Regular stop style log */}
        <View style={{ flexDirection: 'row' }}>
          {/* Left column (dot + connector) */}
          <View style={{ alignItems: 'center' }}>
            {/* Dot */}
            <View
              style={[
                {
                  marginVertical: 2,
                  marginLeft: 10,
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: '#B2B2B2',
                  marginTop: 6,
                  // marginRight: 16,
                  borderWidth: 2,
                  borderColor: 'white',
                },
              ]}
            />

            {/* Connector */}
            {!isLast && (
              <View
                style={{
                  left: 5,
                  // top: 18,
                  width: 1,
                  flex: 1,
                  backgroundColor: '#BABABB',
                }}
              />
            )}
          </View>

          {/* Right column (log content) */}
          <View style={[{ flex: 1, paddingLeft: 8 }]}>
            <Text style={styles.logReason}>{log.category}</Text>
            {/* <Text style={styles.logCategory}>{reasonInfo.category}</Text> */}

            <View style={styles.regularStopTimeRow}>
              <Image source={IMAGES.TIME} style={styles.regularStopTimeIcon} />
              <Text style={styles.regularStopTime}>
                {startTime.toLocaleTimeString('en-GB', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
                {endTime &&
                  ` - ${endTime.toLocaleTimeString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}`}
                {duration !== null && ` (${duration} min)`}
              </Text>
            </View>

            {log.comment && (
              <Text style={styles.logComment} numberOfLines={2}>
                {log.comment}
              </Text>
            )}
          </View>
        </View>

        {/* Connector line */}
        {/* {index > 0 && <View style={styles.regularStopConnector} />} */}
      </View>
    );
  };

  const handleClosePickupModal = () => {
    setShowPickupModal(false);
    setSelectedStop(null);
  };

  // Handle complete journey
  const handleCompleteJourney = async () => {
    const ongoingJourney = ongoingData?.data?.[0];
    if (!ongoingJourney) {
      Alert.alert('Error', 'No ongoing journey found.');
      return;
    }

    try {
      console.log('🏁 Completing journey:', ongoingJourney.id);

      const notes = 'Journey completed from mobile app';
      await completeJourney(ongoingJourney.id, notes);

      // Refresh all journey data
      ongoingRefetch();
      upcomingRefetch();
      completedRefetch();

      Alert.alert('Success', 'Journey completed successfully!');
    } catch (error) {
      console.error('❌ Failed to complete journey:', error);
      Alert.alert('Error', 'Failed to complete journey. Please try again.');
    }
  };

  const handlePickupSubmit = async pickupData => {
    console.log('📦 Pickup/Complete data submitted:', pickupData);

    // If this is a complete action, call the complete load API
    if (selectedStop?.actionType === 'complete') {
      try {
        setIsCompletingLoad(true);
        console.log('🎯 Completing load from modal:', selectedStop.allocatedId);

        // Extract data from the modal
        const odometerReading = pickupData.odometerReading || 50000; // Use provided or default
        const notes = pickupData.notes || 'Load completed from mobile app';

        await completeLoad(selectedStop.allocatedId, odometerReading, notes);

        // Mark this load as completed
        setCompletedLoads(prev => new Set([...prev, selectedStop.allocatedId]));

        // Refresh journey data
        ongoingRefetch();

        Alert.alert('Success', 'Load completed successfully!');
      } catch (error) {
        console.error('❌ Failed to complete load:', error);
        Alert.alert('Error', 'Failed to complete load. Please try again.');
      } finally {
        setIsCompletingLoad(false);
      }
    } else {
      // For regular pickup/drop actions, call control room logs API
      // TODO: Call control room logs API for pickup/drop
      console.log('📦 Regular pickup/drop action:', pickupData);
    }

    setShowPickupModal(false);
    setSelectedStop(null);
  };

  // Handle start journey button press
  const handleStartJourney = journeyId => {
    console.log('🚀 Start button pressed for journey:', journeyId);

    startJourneyMutation.mutate(journeyId, {
      onSuccess: data => {
        console.log('✅ Journey started successfully:', data);
        Alert.alert(
          'Journey Started',
          'Your journey has been started successfully!',
          [{ text: 'OK' }],
        );
      },
      onError: error => {
        console.error('❌ Failed to start journey:', error);
        console.error('❌ Start journey error details:', {
          message: error.message,
          status: error.status,
          response: error.response,
          journeyId: journeyId,
          journeyIdType: typeof journeyId,
          stack: error.stack,
        });
        Alert.alert(
          'Start Journey Failed',
          error.message || 'Failed to start journey. Please try again.',
          [{ text: 'OK' }],
        );
      },
    });
  };

  // Determine which tabs to show based on data
  const hasOngoing = ongoingData?.data?.length > 0;
  const completedCount = completedData?.data?.length || 0;

  // Auto-switch to ongoing tab if there are ongoing journeys
  useEffect(() => {
    if (hasOngoing && activeTab === 'upcoming') {
      setActiveTab('ongoing');
    }
  }, [hasOngoing, activeTab]);

  // Pull to refresh handler - optimized to prevent multiple calls
  const onRefresh = async () => {
    if (refreshing) return; // Prevent multiple simultaneous refresh calls

    setRefreshing(true);
    try {
      // Only refetch the currently active tab to reduce API calls
      switch (activeTab) {
        case 'upcoming':
          await refetchUpcoming();
          break;
        case 'ongoing':
          await refetchOngoing();
          break;
        case 'completed':
          await refetchCompleted();
          break;
        default:
          await refetchUpcoming();
      }

      console.log('✅ Refresh completed for:', activeTab);
    } catch (error) {
      console.error('❌ Error refreshing data:', error);
    } finally {
      // Add small delay to ensure smooth UX
      setTimeout(() => {
        setRefreshing(false);
      }, 500);
    }
  };

  const tabs = hasOngoing
    ? [
        { key: 'ongoing', title: 'Ongoing Journey' },
        { key: 'completed', title: `Completed (${completedCount})` },
      ]
    : [
        { key: 'upcoming', title: 'Next Journey' },
        { key: 'completed', title: `Completed (${completedCount})` },
      ];

  const getCurrentData = () => {
    switch (activeTab) {
      case 'ongoing':
        return ongoingData;
      case 'upcoming':
        return upcomingData;
      case 'completed':
        return completedData;
      default:
        return upcomingData;
    }
  };

  const getCurrentJourneys = () => {
    const data = getCurrentData();
    return data?.data || [];
  };

  // Current journey data for timer context (after function is defined)
  const currentJourney = getCurrentJourneys()?.[0] || null;
  console.log(currentJourney, 'currentJourneycurrentJourneycurrentJourney');
  // Simple timeline - Match SupplAI exactly
  const createSmartTimeline = allocatedLoads => {
    if (!allocatedLoads || allocatedLoads.length === 0) return [];

    // Filter: sortId >= 0 (show ALL including previous journey)
    const filteredLoads = allocatedLoads.filter(
      load => (load.sortId || 0) >= 0,
    );

    // Sort by sortId
    const sortedLoads = [...filteredLoads].sort(
      (a, b) => (a.sortId || 0) - (b.sortId || 0),
    );

    // Create timeline - one milestone per allocatedLoad
    const timeline = sortedLoads.map((load, index) => ({
      type: 'milestone',
      location: load.dropOffPoint, // Use dropOffPoint as milestone location
      time: load.plannedDropOffDT, // Use plannedDropOffDT as milestone time
      allocatedId: load.allocatedId, // Keep allocatedId for tracking
      isLast: index === sortedLoads.length - 1,
    }));

    return timeline;
  };

  const isLoading = upcomingLoading || ongoingLoading || completedLoading;
  const currentData = getCurrentData();
  const journey = currentData?.data?.[0]; // Get first journey for current tab
  const ongoingJourney = ongoingData?.data?.[0]; // Get ongoing journey (independent of tab)

  // Console log journey data for debugging
  console.log('📊 Current Data:', currentData);
  console.log(
    '🔥 Ongoing Journey (Fixed):',
    (ongoingJourney, null, 2),
  );
  console.log(
    '📦 Allocated Loads Count:',
    journey?.allocatedLoads?.length || 0,
  );
  console.log('📍 Active Tab:', activeTab);
  console.log('🎯 Has Ongoing:', hasOngoing);

  if (journey?.allocatedLoads) {
    journey.allocatedLoads.forEach((load, index) => {
      console.log(load,"loadadadloadadadloadadad");
      console.log(`📦 Load ${index + 1}:`, {
        id: load.allocatedId,
        pickup: load.pickUpPoint,
        dropoff: load.dropOffPoint,
        pickupTime: load.plannedPickUpDT,
        dropoffTime: load.plannedDropOffDT,
      });
    });
  }

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.driverInfo}>
        <Image source={IMAGES.DUMMY_PROFILE} style={styles.avatar} />
        <View>
          <Text style={styles.driverName}>{driverName}</Text>
          <Text style={styles.fleetNo}>Fleet No: {journey?.fleetNo}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.notificationIcon}>
        <Image source={IMAGES.BELL} style={styles.bellIcon} />
        <View style={styles.notificationDot} />
      </TouchableOpacity>
    </View>
  );

  const renderOngoingJourney = () => {
    if (!hasOngoing || !ongoingJourney) return null;
    // Extract route information from ongoing journey only
    const startLocation = ongoingJourney.startPoint?.split(',')[0] || '88 DR';
    const endLocation = ongoingJourney.endPoint?.split(',')[0] || 'CPT';
console.log(ongoingData?.data[0]?.fleetNo,"hsdgfhjgjhgghkigkjh")
    // Calculate progress (mock for now - you can implement real calculation later)
    const progressPercentage = 15;

    return (
      <View style={styles.ongoingContainer}>
        {/* Header with Driver Info and Notification */}
        <View style={styles.ongoingHeader}>
          <View style={styles.driverInfoWhite}>
            <Image source={IMAGES.DUMMY_PROFILE} style={styles.avatarWhite} />
            <View>
              <Text style={styles.driverNameWhite}>{driverName}</Text>
              <Text style={styles.fleetNoWhite}>Fleet No: {ongoingData?.data[0]?.fleetNo}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationIconWhite}>
            <Image source={IMAGES.BELL} style={styles.bellIconWhite} />
            <View style={styles.notificationDotWhite} />
          </TouchableOpacity>
        </View>

        {/* Route Title */}
        <Text style={styles.routeTitle}>
          {startLocation} —— {endLocation}
        </Text>

        {/* Journey Stats */}
        <View style={styles.journeyStats}>
        
          <View style={styles.statItem}>
            <Image source={IMAGES.TIME} style={styles.statIcon} />
            <Text style={styles.statText}>2 Hrs</Text>
          </View>
          <View style={styles.statItem}>
            <Image source={IMAGES.SEND} style={styles.statIcon} />
            <Text style={styles.statText}>800 miles</Text>
          </View>
        </View>

        {/* Progress Section */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Journey Progress</Text>
          <Text style={styles.progressValue}>{progressPercentage}%</Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View
            style={[styles.progressFill, { width: `${progressPercentage}%` }]}
          />
        </View>

        {/* Next Stop Section */}
        <View style={styles.nextStopContainer}>
          <View style={styles.nextStopBadge}>
            <Text style={styles.nextStopText}>Next Stop</Text>
          </View>
          <View style={styles.nextStopDetails}>
            <View style={styles.nextStopInfo}>
              <Image source={IMAGES.TIME} style={styles.nextStopIcon} />
              <Text style={styles.nextStopTime}>ETA 5:12 30 jun, 5:30 PM</Text>
            </View>
            <View style={styles.nextStopLocation}>
              <Image source={IMAGES.MapPin} style={styles.nextStopIcon} />
              <Text style={styles.nextStopAddress}>89 Dock Rd, Cape Town, WC</Text>
            </View>
          </View>
          <View style={styles.mapThumbnail}>
            <Image source={IMAGES.MAP1} style={styles.mapImage} />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          {/* <TouchableOpacity style={styles.pickupButton}>
           

            <Image source={IMAGES.MapPin} style={styles.buttonIcon} />
            <Text style={styles.pickupButtonText}>Pick-up</Text>
            
          </TouchableOpacity> */}
          <TouchableOpacity 
            style={[styles.pauseTripButton,{backgroundColor:isAllLoadsCompleted?COLORS.CARD_BACKGROUND:COLORS.SLEEP}]}
            onPress={handlePauseTrip}
          >
                         {/* <Image source={isAllLoadsCompleted?IMAGES.TRUCK:IMAGES.CIRCLEPAUSE} style={[styles.buttonIcon, {tintColor: COLORS.CARD_BACKGROUND}]} />
            <Text style={styles.pauseTripButtonText}>{isAllLoadsCompleted?"Start Next Trip":"Pause Trip"}</Text> */}
             <Image source={isAllLoadsCompleted? IMAGES.TRIPS:IMAGES.CIRCLEPAUSE} style={[styles.buttonIcon, {tintColor:isAllLoadsCompleted? COLORS.BLACK:COLORS.CARD_BACKGROUND}]} />
             <Text style={[styles.pauseTripButtonText,{color:isAllLoadsCompleted?COLORS.BLACK:COLORS.CARD_BACKGROUND}]}>{isAllLoadsCompleted?"Start Next Trip":"Pause Trip"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderTabs = () => (
    <View style={styles.tabContainer}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.key}
          style={[styles.tab, activeTab === tab.key && styles.activeTab]}
          onPress={() => setActiveTab(tab.key)}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === tab.key && styles.activeTabText,
            ]}
          >
            {tab.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderJourneyCards = () => {
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <Text>Loading journeys...</Text>
        </View>
      );
    }

    const journeys = getCurrentJourneys();

    if (journeys.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text>No {activeTab} journeys found</Text>
        </View>
      );
    }

    // For ongoing journeys, show route timeline
    if (activeTab === 'ongoing' && journeys.length > 0) {
      const ongoingJourney = journeys[0];
      return (
        <View key="ongoing-timeline" style={styles.ongoingTimelineContainer}>
          {createSmartTimeline(ongoingJourney.allocatedLoads).map(
            (step, index, array) => {
              const isCompleted = completedLoads.has(step.allocatedId);
              const isCurrentActive = index === 0 && !isCompleted;
              const isFutureLoad = index > 0 && !isCompleted;

              return (
                <View
                  key={`timeline-${step.allocatedId}-${index}`}
                  style={styles.timelineStopItem}
                >
                  {/* Current active load gets blue background card */}
                  {isCurrentActive ? (
                    <View style={styles.currentStopCard}>
                      <View style={styles.currentStopContent}>
                        <View style={styles.currentStopLeftSection}>
                          <Image
                            source={IMAGES.SEND}
                            style={styles.currentStopLocationIcon}
                          />
                          <View style={styles.currentStopVerticalLine} />
                        </View>
                        <View style={styles.currentStopMainContent}>
                          <Text style={styles.currentStopLocation}>
                            {step.location}
                          </Text>
                          <View style={styles.currentStopTimeRow}>
                            <Image
                              source={IMAGES.TIME}
                              style={styles.currentStopTimeIcon}
                            />
                            <Text style={styles.currentStopTime}>
                              {new Date(step.time).toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: 'short',
                              })}
                              ,{' '}
                              {new Date(step.time).toLocaleTimeString('en-GB', {
                                hour: '2-digit',
                                minute: '2-digit',
                                hour12: false,
                              })}
                            </Text>
                          </View>
                        </View>
                        {/* <TouchableOpacity
                          style={styles.currentStopCompleteButton}
                          onPress={() => handleStopPress(step, 'complete')}
                        >
                          <Text style={styles.currentStopCompleteText}>
                            Complete Load
                          </Text>
                        </TouchableOpacity> */}
                      </View>
                    </View>
                  ) : isCompleted ? (
                    /* Completed loads - grayed out */
                    <View style={styles.completedStopItem}>
                      <View style={styles.completedStopDot} />
                      <View style={styles.completedStopContent}>
                        <Text style={styles.completedStopLocation}>
                          {step.location}
                        </Text>
                        <View style={styles.completedStopTimeRow}>
                          <Image
                            source={IMAGES.TIME}
                            style={styles.completedStopTimeIcon}
                          />
                          <Text style={styles.completedStopTime}>
                            {new Date(step.time).toLocaleDateString('en-GB', {
                              day: '2-digit',
                              month: 'short',
                            })}
                            ,{' '}
                            {new Date(step.time).toLocaleTimeString('en-GB', {
                              hour: '2-digit',
                              minute: '2-digit',
                              hour12: false,
                            })}
                          </Text>
                        </View>
                        <Text style={styles.completedStopStatus}>
                          ✅ Completed
                        </Text>
                      </View>
                    </View>
                  ) : (
                    /* Future loads - regular gray dots */
                    <View style={styles.regularStopItem}>
                      <View style={styles.regularStopDot} />
                      <View style={styles.regularStopContent}>
                        <Text style={styles.regularStopLocation}>
                          {step.location}
                        </Text>
                        <View style={styles.regularStopTimeRow}>
                          <Image
                            source={IMAGES.TIME}
                            style={styles.regularStopTimeIcon}
                          />
                          <Text style={styles.regularStopTime}>
                            {new Date(step.time).toLocaleDateString('en-GB', {
                              day: '2-digit',
                              month: 'short',
                            })}
                            ,{' '}
                            {new Date(step.time).toLocaleTimeString('en-GB', {
                              hour: '2-digit',
                              minute: '2-digit',
                              hour12: false,
                            })}
                          </Text>
                        </View>
                      </View>
                    </View>
                  )}

                  {/* Control Room Logs for this allocated ID */}
                  {(() => {
                    const logsForThisLoad = getLogsForAllocatedId(
                      step.allocatedId,
                    );
                    if (logsForThisLoad.length > 0) {
                      return (
                        <View style={styles.controlRoomLogsContainer}>
                          {logsForThisLoad.map(log =>
                            renderControlRoomLog(log),
                          )}
                        </View>
                      );
                    }
                    return null;
                  })()}

                  {/* Connector line for regular stops */}
                  {!step.isLast && index > 0 && (
                    <View style={styles.regularStopConnector} />
                  )}
                </View>
              );
            },
          )}
        </View>
      );
    }

    return journeys.map(journey => {
      if (activeTab === 'upcoming') {
        return (
          <View key={journey.id} style={styles.journeyCard}>
            <Text style={styles.journeyTitle}>
              {journey.journeyNumberId || 'JHB — CPT'}
            </Text>
            <View style={styles.estimateRow}>
              <Image source={IMAGES.TIME} style={styles.estimateIcon} />
              <Text style={styles.estimateText}>
                Est. time: {journey.overallEstimatedTravelTime || '45'} Hrs (
                {journey.overallEstimatedKms || '800'} miles)
              </Text>
            </View>

            {/* Simple Timeline - Match SupplAI Exactly */}
            {createSmartTimeline(journey.allocatedLoads).map(
              (step, index, array) => (
                <View
                  key={`${step.allocatedId}-${index}`}
                  style={styles.loadItem}
                >
                  <View
                    style={[styles.loadDot, step.isLast && styles.finalDot]}
                  />
                  <View style={styles.loadDetails}>
                    <Text style={styles.loadLocation}>{step.location}</Text>

                    <View style={styles.loadTimeRow}>
                      <Image source={IMAGES.TIME} style={styles.timeIcon} />
                      <Text style={styles.loadTime}>
                        {new Date(step.time).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: '2-digit',
                        })}{' '}
                        {new Date(step.time).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: false,
                        })}
                      </Text>
                    </View>
                  </View>

                  {/* Add connecting line except for last item */}
                  {index < array.length - 1 && (
                    <View style={styles.verticalConnector} />
                  )}
                </View>
              ),
            )}

            {/* Only Start button - no Decline */}
            <View style={styles.singleActionButton}>
              <TouchableOpacity
                style={[
                  styles.startButton,
                  startJourneyMutation.isPending && styles.disabledButton,
                ]}
                onPress={() => handleStartJourney(journey.id)}
                disabled={startJourneyMutation.isPending}
              >
                <Text style={styles.startText}>
                  {startJourneyMutation.isPending ? 'Starting...' : 'Start'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      }

      if (activeTab === 'ongoing') {
        return (
          <View key={journey.id} style={styles.journeyCard}>
            {journey.allocatedLoads?.map((load, index) => (
              <View key={load.allocatedId} style={styles.loadItem}>
                <View
                  style={[styles.loadDot, index === 0 && styles.completedDot]}
                />
                <View style={styles.loadDetails}>
                  <Text
                    style={[
                      styles.loadLocation,
                      index === 0 && styles.completedText,
                    ]}
                  >
                    {load.pickUpPoint}
                  </Text>
                  {index === 0 && (
                    <Text style={styles.pickedUpText}>
                      Picked up date:{' '}
                      {new Date(load.plannedPickUpDT).toLocaleDateString(
                        'en-GB',
                        {
                          day: 'numeric',
                          month: 'short',
                        },
                      )}
                      ,{' '}
                      {new Date(load.plannedPickUpDT).toLocaleTimeString(
                        'en-US',
                        {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true,
                        },
                      )}
                    </Text>
                  )}
                  {index === 1 && (
                    <View style={styles.activeLoadRow}>
                      <View style={styles.loadTimeRow}>
                        <Image source={IMAGES.TIME} style={styles.timeIcon} />
                        <Text style={styles.loadTime}>
                          {new Date(load.plannedPickUpDT).toLocaleDateString(
                            'en-GB',
                            {
                              day: 'numeric',
                              month: 'short',
                            },
                          )}
                          ,{' '}
                          {new Date(load.plannedPickUpDT).toLocaleTimeString(
                            'en-US',
                            {
                              hour: 'numeric',
                              minute: '2-digit',
                              hour12: true,
                            },
                          )}
                        </Text>
                      </View>
                      <TouchableOpacity style={styles.pickupButton}>
                        <Text style={styles.pickupButtonText}>Pickup</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        );
      }

      if (activeTab === 'completed') {
        return (
          <HomeCard
            // key={index}
            from={journey.startPoint}
            to={journey.endPoint}
            estTime={new Date(journey.actualEndDt).toLocaleDateString()}
            distance={
              journey.overallEstimatedKms
                ? `${journey.overallEstimatedKms} km`
                : 'N/A'
            }
            steps={journey.allocatedLoads}
            status={journey.journeyStatus}
            activeTab={activeTab}
            // hasWaypoints={hasWaypoints}
            // isExpanded={hasWaypoints ? expandedCards[index] : false}
            onToggleExpand={() => toggleCardExpand(index)}
            onDeclinePress={() => {}}
            // onViewPress={() => {
            //   navigation.navigate('ViewRouteDetails', {
            //     journeyId: journey?.id,
            //     activeTab: activeTab,
            //   });
            // }}
          />
        );
      }

      return null;
    });
  };

  return (
    <>
      <RootView
        loading={isLoading}
        statusBarBgColor={!hasOngoing ? '#FFFFFF' : COLORS.BLACK}
        statusBarBarStyle={hasOngoing ? 'light-content' : 'dark-content'}
      >
        {!hasOngoing && renderHeader()}
        {renderOngoingJourney()}
        {renderTabs()}
        <ScrollView
          style={styles.container}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.PRIMARY]}
              tintColor={COLORS.PRIMARY}
            />
          }
        >
          {renderJourneyCards()}

          {/* Dynamic Pause/Complete Button - Show only on ongoing tab */}
          {activeTab === 'ongoing' &&
            hasOngoing &&
            (() => {
              const ongoingJourney = ongoingData?.data?.[0];
              const totalLoads = ongoingJourney?.allocatedLoads?.length || 0;
              const completedCount = completedLoads.size;
                            const allLoadsCompleted =
                totalLoads > 0 && completedCount >= totalLoads;
              return (
                <TouchableOpacity
                  style={
                    allLoadsCompleted
                      ? styles.completeJourneyButton
                      : styles.pauseTripButton
                  }
                  onPress={
                    allLoadsCompleted ? handleCompleteJourney : handlePauseTrip
                  }
                >
                  <Text
                    style={
                      allLoadsCompleted
                        ? styles.completeJourneyText
                        : styles.pauseTripText
                    }
                  >
                    {allLoadsCompleted ? 'Complete Journey' : 'Pause Trip'}
                  </Text>
                </TouchableOpacity>
              );
            })()}
        </ScrollView>

        {/* Floating Timer Widget - Only show when timer is active */}
        {activeTimerLogId && (
          <FloatingTimerWidget
            isActive={!!activeTimerLogId}
            category={selectedStopType}
            timerData={activeTimerData}
            onPress={() => {
              // Reopen the stop modal to complete the timer
              console.log('🎯 Timer widget pressed - reopening stop modal');
              setShowStopModal(true);
            }}
            onStop={() => {
              // Quick stop timer confirmation
              Alert.alert(
                'Stop Timer',
                `Are you sure you want to stop the ${selectedStopType} timer?`,
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Stop',
                    style: 'destructive',
                    onPress: async () => {
                      if (activeTimerLogId) {
                        await handleStopSubmit({
                          stopType: selectedStopType,
                          cost: 0,
                          quantity: 0,
                          comment: `${selectedStopType} stop completed via widget`,
                          formattedDuration: '00:00:00',
                          elapsedSeconds: 0,
                        });
                      }
                    },
                  },
                ],
              );
            }}
          />
        )}
      </RootView>

      {/* MODALS - OUTSIDE OF ROOTVIEW TO PREVENT Z-INDEX ISSUES */}

      {/* Step 1: Stop Reason Selector Modal */}
      <StopReasonSelector
        visible={showReasonSelector}
        onClose={handleCloseReasonSelector}
        onSelectReason={handleStopReasonSelected}
      />

      {/* Step 2: Stop Details Modal (Fuel/Sleep/Food/Other) */}
      <FuelStopModal
        visible={showStopModal}
        onClose={handleCloseStopModal}
        onSubmit={handleStopSubmit}
        stopType={selectedStopType}
        journeyData={{
          ...currentJourney,
          startTime: activeTimerData?.startTime,
          logId: activeTimerLogId,
          elapsedSeconds: activeTimerData?.elapsedSeconds,
        }}
        timerLogId={activeTimerLogId}
      />

      {/* Step 3: Pickup/Drop Modal */}
      <PickupDropModal
        visible={showPickupModal}
        onClose={handleClosePickupModal}
        onSubmit={handlePickupSubmit}
        selectedStop={selectedStop}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: 'bold',
    color: COLORS.BLACK,
  },
  fleetNo: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GRAY,
  },
  notificationIcon: {
    position: 'relative',
  },
  bellIcon: {
    width: 24,
    height: 24,
  },
  notificationDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
  },
  ongoingContainer: {
    backgroundColor: COLORS.BLACK, // Dark background like in the image
    marginTop: 0, // No top margin for full width
    marginBottom: 24,
    paddingTop: 20, // Top padding for status bar area
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 30, // Extra border radius on bottom
    borderBottomRightRadius: 30, // Extra border radius on bottom
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  ongoingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  driverInfoWhite: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWhite: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  driverNameWhite: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: '600',
    color: COLORS.SECONDARY, // White text
  },
  fleetNoWhite: {
    fontSize: Typography.fontSizes.fs13,
    color: 'rgba(255, 255, 255, 0.7)', // Semi-transparent white
  },
  notificationIconWhite: {
    position: 'relative',
  },
  bellIconWhite: {
    width: 20,
    height: 20,
    tintColor: COLORS.SECONDARY, // White bell
  },
  notificationDotWhite: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30', // Red notification dot
  },
  routeTitle: {
    fontSize: Typography.fontSizes.fs20, // Even smaller heading
    fontWeight: '500', // Lighter weight
    color: COLORS.SECONDARY, // White text
    textAlign: 'center',
    marginBottom: 12, // Less margin
    letterSpacing: 0.3, // Minimal letter spacing
  },
  journeyStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginBottom: 20, // Reduced margin
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    width: 18,
    height: 18,
    marginRight: 8,
    tintColor: COLORS.SECONDARY, // White icons
  },
  statText: {
    color: COLORS.SECONDARY, // White text
    fontSize: Typography.fontSizes.fs16,
    fontWeight: '500',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressLabel: {
    color: COLORS.SECONDARY, // White text
    fontSize: Typography.fontSizes.fs15,
    fontWeight: '500',
  },
  progressValue: {
    color: COLORS.SECONDARY, // White text
    fontSize: Typography.fontSizes.fs15,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)', // Semi-transparent white background
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.SECONDARY, // White progress fill
    borderRadius: 3,
  },
  nextStopContainer: {
    marginTop: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextStopBadge: {
    position: 'absolute',
    top: -8,
    left: 16,
    backgroundColor: COLORS.SECONDARY,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  nextStopText: {
    color: COLORS.BLACK,
    fontSize: 12,
    fontWeight: '600',
  },
  nextStopDetails: {
    flex: 1,
    marginTop: 8,
  },
  nextStopInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  nextStopLocation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextStopIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    tintColor: COLORS.SECONDARY,
  },
  nextStopTime: {
    color: COLORS.SECONDARY,
    fontSize: 13,
    fontWeight: '400',
  },
  nextStopAddress: {
    color: COLORS.SECONDARY,
    fontSize: 14,
    fontWeight: '500',
  },
  mapThumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    overflow: 'hidden',
    marginLeft: 12,
  },
  mapImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  actionButtonsContainer: {
    // flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  pickupButton: {
   width:'100%',
    backgroundColor: COLORS.SECONDARY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,

  },
  pauseTripButton: {
  
    width:'100%',
    backgroundColor: COLORS.CARD_BACKGROUND,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  buttonIcon: {
    width: Matrics.ms(20),
    height: Matrics.ms(20),
    resizeMode:'contain',
    // tintColor: COLORS.BLACK,
  },
  pickupButtonText: {
    color: COLORS.BLACK,
    fontSize: 16,
    fontWeight: '600',
  },
  pauseTripButtonText: {
    color: COLORS.CARD_BACKGROUND,
    fontSize: 16,
    fontWeight: '600',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E5E5EA', // Slightly darker background
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 30,
    padding: 3,
    height: 48,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 24,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 1,
  },
  activeTab: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  tabText: {
    fontSize: Typography.fontSizes.fs14,
    color: '#6D6D70', // Darker, more subtle inactive text
    fontWeight: '500',
    textAlign: 'center',
    opacity: 0.7, // Add opacity for inactive tabs
  },
  activeTabText: {
    color: COLORS.BLACK,
    fontWeight: '600',
    opacity: 1, // Full opacity for active tab
  },
  journeyCard: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    margin: 20,
    padding: 20,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  journeyTitle: {
    fontSize: Typography.fontSizes.fs20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  estimateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  estimateIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
  },
  estimateText: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GRAY,
  },
  loadItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    position: 'relative',
  },
  loadDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#B2B2B2',
    marginTop: 6,
    marginRight: 16,
    borderWidth: 2,
    borderColor: 'white',
  },
  completedDot: {
    backgroundColor: COLORS.GREEN, // Use GREEN instead of SUCCESS
  },

  finalDot: {
    backgroundColor: COLORS.GREEN,
    borderWidth: 2,
    borderColor: COLORS.SECONDARY, // Use SECONDARY which is white
  },
  currentStopDot: {
    backgroundColor: '#4169E1',
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'white',
  },
  currentStopContainer: {
    backgroundColor: '#F4F9FF',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#D1E7FF',
    padding: 12,
    marginLeft: 8,
  },
  currentStopHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  currentStopIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    tintColor: '#4169E1',
  },
  currentStopLocation: {
    color: '#0040FF',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 24,
  },
  currentStopTime: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },

 
  actionButton: {
    backgroundColor: '#1F2937',
    borderRadius: 6,
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  timelineContainer: {
    marginVertical: 15,
  },
  ongoingTimelineContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  timelineStopItem: {
    marginBottom: 15,
  },
  // Current stop (blue card) styles - Much more compact
  currentStopCard: {
    backgroundColor: '#F0F4FF', // Slightly more visible iOS-style blue tint
    borderRadius: 10, // Slightly more rounded for modern iOS feel
    borderWidth: 1,
    borderColor: '#D6E3FF', // More defined but still soft border
    paddingVertical: 14, // More breathing room
    paddingHorizontal: 18, // More breathing room
    marginHorizontal: 4, // Reduced side margins for better alignment
  },
  currentStopContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentStopLeftSection: {
    alignItems: 'center',
    marginRight: 12,
  },
  currentStopLocationIcon: {
    width: 16,
    height: 16,
    tintColor: '#1D4ED8', // Match location text color
    marginBottom: 3,
  },
  currentStopVerticalLine: {
    width: 1,
    height: 30, // Taller to span properly
    backgroundColor: '#C1C7D0', // More visible gray
    marginTop: 4,
  },
  currentStopMainContent: {
    flex: 1,
    justifyContent: 'center',
  },
  currentStopLocation: {
    color: '#1D4ED8', // Better readability
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 18, // Tighter line height
    marginBottom: 4, // Slightly more gap
  },
  currentStopTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2, // Small top margin for time
    marginBottom: 2, // Small bottom margin for time
  },
  currentStopTimeIcon: {
    width: 12,
    height: 12,
    marginRight: 4,
    tintColor: '#2563EB',
  },
  currentStopTime: {
    color: '#3B82F6', // Softer blue
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 16, // Tighter line height
  },
  currentStopCompleteButton: {
    backgroundColor: '#1F2937',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'center',
  },
  currentStopCompleteText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  // Completed load styles
  completedStopItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    opacity: 0.6, // Grayed out
  },
  completedStopDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#9CA3AF', // Gray color for completed
    borderWidth: 2,
    borderColor: 'white',
    marginRight: 15,
    marginTop: 4,
  },
  completedStopContent: {
    flex: 1,
  },
  completedStopLocation: {
    color: '#6B7280', // Grayed out text
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  completedStopTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  completedStopTimeIcon: {
    width: 12,
    height: 12,
    marginRight: 4,
    tintColor: '#9CA3AF',
  },
  completedStopTime: {
    color: '#9CA3AF',
    fontSize: 14,
    fontWeight: '400',
  },
  completedStopStatus: {
    color: '#10B981', // Green for completed
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  completedStopConnector: {
    width: 1,
    height: 20,
    backgroundColor: '#E5E7EB',
    marginLeft: 6,
    marginTop: 5,
  },
  // Regular stops styles
  regularStopItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    position: 'relative',
    bottom: 10,
  },
  regularStopDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.BLACK,
    marginTop: 6,
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'white',
    marginLeft: 2,
  },
  regularStopContent: {
    flex: 1,
  },
  regularStopLocation: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 4,
  },
  regularStopTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularStopTimeIcon: {
    width: 14,
    height: 14,
    marginRight: 6,
    tintColor: '#6B7280',
  },
  regularStopTime: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  regularStopConnector: {
    position: 'absolute',
    left: 27.5,
    top: 12,
    bottom: -20,
    width: 1,
    backgroundColor: '#BABABB',
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#18181B',
    marginBottom: 15,
    paddingHorizontal: 20,
  },

  connector: {
    width: 2,
    height: 15,
    backgroundColor: COLORS.LIGHT_GRAY,
    marginLeft: 16,
    marginVertical: -5,
  },
  verticalConnector: {
    position: 'absolute',
    left: 4,
    top: 20,
    bottom: -20,
    width: 1,
    backgroundColor: COLORS.LIGHT_GRAY,
    zIndex: -1,
  },
  loadDetails: {
    flex: 1,
  },
  loadLocation: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: '500',
    marginBottom: 4,
  },
  completedText: {
    color: COLORS.GRAY,
  },
  loadTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    tintColor: COLORS.GRAY,
  },
  loadTime: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GRAY,
  },
  pickedUpText: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.GRAY,
  },
  activeLoadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },


  singleActionButton: {
    marginTop: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 15,
  },
  declineButton: {
    flex: 1,
    backgroundColor: COLORS.LIGHT_GRAY,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButton: {
    width: '100%',
    backgroundColor: COLORS.BLACK,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: COLORS.GRAY,
    opacity: 0.6,
  },
  declineText: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: 'bold',
    color: COLORS.BLACK,
  },
  startText: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: 'bold',
    color: COLORS.SECONDARY, // Use SECONDARY which is white
    textAlign: 'center',
  },
  
  pauseTripText: {
    fontSize: Typography.fontSizes.fs14, // Smaller text
    fontWeight: '600', // Less bold
    color: COLORS.SECONDARY, // White text
  },
  completeJourneyButton: {
    backgroundColor: '#10B981', // Green for completion
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    marginHorizontal: 20,
    width: 'auto',
    bottom: 10,
  },
  completeJourneyText: {
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '600',
    color: 'white',
  },
  // Control Room Logs Styles
  controlRoomLogsContainer: {
    marginTop: 8,
    marginLeft: 5,
    // paddingLeft: 10,
    // borderLeftWidth: 1,
    // borderLeftColor: '#E5E7EB',
  },
  controlRoomLogItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    // backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 8,
    marginBottom: 0,
    // borderLeftWidth: 3,
    // borderLeftColor: '#3B82F6',
  },
  logIconContainer: {
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logIcon: {
    width: 20,
    height: 20,
    tintColor: '#3B82F6',
  },
  logContent: {
    flex: 1,
  },
  logReason: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
    lineHeight: 20,
  },
  logCategory: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 4,
  },
  logTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  logTime: {
    fontSize: 12,
    color: '#4B5563',
    marginRight: 8,
  },
  logDuration: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '500',
  },
  logComment: {
    fontSize: 12,
    color: '#6B7280',
    // fontStyle: 'italic',
  },
  logStatusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  logStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  debugContainer: {
    backgroundColor: COLORS.LIGHT_GRAY,
    margin: 20,
    padding: 15,
    borderRadius: 8,
  },
  debugText: {
    fontSize: Typography.fontSizes.fs12,
    marginBottom: 4,
  },

  completedJourneyCard: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    margin: 20,
    padding: 20,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.GREEN,
  },
  completedStatus: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GREEN,
    marginBottom: 8,
    fontWeight: '500',
  },
  completedRoute: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GRAY,
    marginBottom: 4,
  },
  completedLoads: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.DARK_GRAY,
  },
});

export default Home;
