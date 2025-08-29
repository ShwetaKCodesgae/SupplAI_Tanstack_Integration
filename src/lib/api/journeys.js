import { apiGet, apiPost, apiPut } from './client';

/**
 * Journey API functions
 */

// Get journeys by status
export const getJourneys = async (status = 'upcoming') => {
  try {
    const response = await apiGet(`/getJourneys?status=${status}`);
    return response;
  } catch (error) {
    console.error(`Failed to fetch ${status} journeys:`, error);
    throw error;
  }
};

// Get upcoming journeys
export const getUpcomingJourneys = () => getJourneys('upcoming');

// Get ongoing journeys
export const getOngoingJourneys = () => getJourneys('ongoing');

// Get completed journeys
export const getCompletedJourneys = () => getJourneys('completed');

// Complete load
export const completeLoad = async (
  allocatedId,
  odometerReading,
  notes = '',
) => {
  try {
    console.log(
      '🎯 Completing load with ID:',
      allocatedId,
      'Odometer:',
      odometerReading,
    );

    const response = await apiPost(`/mobile/load/${allocatedId}/complete`, {
      odometerReading: odometerReading,
      notes: notes,
    });
    console.log('✅ Load completed successfully:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to complete load:', error);
    console.error('❌ Error details:', {
      message: error.message,
      status: error.status,
      response: error.response,
      stack: error.stack,
    });
    throw error;
  }
};

// Complete journey
export const completeJourney = async (journeyId, notes = '') => {
  try {
    console.log('🏁 Completing journey with ID:', journeyId);

    const response = await apiPost(`/mobile/journey/${journeyId}/complete`, {
      actualEndTime: new Date().toISOString(),
      notes: notes,
    });
    console.log('✅ Journey completed successfully:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to complete journey:', error);
    console.error('❌ Error details:', {
      message: error.message,
      status: error.status,
      response: error.response,
      stack: error.stack,
    });
    throw error;
  }
};

// Get control room load logs
export const getControlRoomLoadLogs = async journeyId => {
  try {
    console.log('📋 Fetching control room logs for journey:', journeyId);

    const response = await apiGet(
      `/getControlRoomLoadLogs?journeyId=${journeyId}`,
    );
    console.log('✅ Control room logs fetched successfully:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to fetch control room logs:', error);
    console.error('❌ Error details:', {
      message: error.message,
      status: error.status,
      response: error.response,
      stack: error.stack,
    });
    throw error;
  }
};

// Start journey
export const startJourney = async journeyId => {
  try {
    // Convert journeyId to string to match API expectations
    const journeyIdString = String(journeyId);
    console.log(
      '🚀 Starting journey with ID:',
      journeyIdString,
      '(converted from:',
      typeof journeyId,
      ')',
    );

    const response = await apiPost(`/mobile/journey/${journeyIdString}/start`, {
      actualStartTime: new Date().toISOString(),
      notes: 'Journey started from mobile app',
    });
    console.log('✅ Journey started successfully:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to start journey:', error);
    console.error('❌ Error details:', {
      message: error.message,
      status: error.status,
      response: error.response,
      stack: error.stack,
    });
    throw error;
  }
};

// Start timer for stop (fuel, sleep, food, other)
export const startTimer = async timerData => {
  try {
    console.log('⏱️ Starting timer with data:', timerData);

    // Map stop types to reason numbers
    const reasonMap = {
      fuel: 1,
      sleep: 2,
      food: 3,
      other: 4,
    };

    // Create payload in the exact format expected by API
    const payload = {
      journeyId: String(timerData.journeyId),
      category: timerData.stopType || timerData.category || 'fuel',
      reason:
        reasonMap[timerData.stopType] || reasonMap[timerData.category] || 1,
      fleetNo: timerData.fleetNo || 'EX07',
      comment:
        timerData.comment || `${timerData.stopType || 'fuel'} stop started`,
    };

    console.log('📤 Sending timer payload:', payload);
    const response = await apiPost('/mobile/timer/start', payload);
    console.log('✅ Timer started successfully:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to start timer:', error);

    throw error;
  }
};

// Get timer status
export const getTimerStatus = async () => {
  try {
    console.log('📊 Getting timer status...');
    const response = await apiGet('/mobile/timer/status');
    console.log('✅ Timer status retrieved:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to get timer status:', error);
    console.error('❌ Timer status error details:', {
      message: error.message,
      status: error.status,
      response: error.response,
      stack: error.stack,
    });
    throw error;
  }
};

// Stop timer
export const stopTimer = async (logId, stopData) => {
  try {
    const logIdString = String(logId);
    console.log('⏹️ Stopping timer with ID:', logIdString);
    console.log('📤 Stop data:', stopData);

    const response = await apiPut(
      `/mobile/timer/${logIdString}/stop`,
      stopData,
    );
    console.log('✅ Timer stopped successfully:', response);
    return response;
  } catch (error) {
    console.error('❌ Failed to stop timer:', error);
    console.error('❌ Stop timer error details:', {
      message: error.message,
      status: error.status,
      response: error.response,
      logId: logIdString,
      stopData: stopData,
      stack: error.stack,
    });
    throw error;
  }
};
