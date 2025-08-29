import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiPost, apiPut } from '../lib/api/client';

const TIMER_STORAGE_KEY = '@SupplAI_ActiveTimer';

// Timer categories and reasons mapping
export const TIMER_CATEGORIES = {
  FUEL: 'fuel',
  SLEEP: 'sleep', 
  FOOD: 'food',
  OTHER: 'other'
};

export const TIMER_REASONS = {
  [TIMER_CATEGORIES.FUEL]: 1,
  [TIMER_CATEGORIES.SLEEP]: 2,
  [TIMER_CATEGORIES.FOOD]: 3,
  [TIMER_CATEGORIES.OTHER]: 4
};

const useTimerStore = create((set, get) => ({
  // Timer State
  isActive: false,
  startTime: null,
  elapsedSeconds: 0,
  category: null, // 'fuel', 'sleep', 'food', 'other'
  reason: null,
  comment: null,
  
  // Journey Context
  journeyId: null,
  allocatedId: null,
  fleetNo: null,
  vinNo: null,
  
  // API Response Data
  logId: null,
  timerData: null,
  
  // Timer interval reference
  intervalId: null,

  // Start Timer Action
  startTimer: async (timerParams) => {
    try {
      const { category, journeyId, allocatedId, fleetNo, vinNo, comment } = timerParams;
      
      // Validate required parameters
      if (!category || !journeyId) {
        throw new Error('Category and Journey ID are required to start timer');
      }

      const reason = TIMER_REASONS[category];
      if (!reason) {
        throw new Error(`Invalid timer category: ${category}`);
      }

      console.log('🚀 Starting timer with params:', timerParams);

      // Call API to start timer
      const apiPayload = {
        journeyId,
        category,
        reason,
        ...(allocatedId && { allocatedId }),
        ...(fleetNo && { fleetNo }),
        ...(vinNo && { vinNo }),
        ...(comment && { comment })
      };

      console.log('📡 Calling timer start API:', apiPayload);
      const response = await apiPost('/mobile/timer/start', apiPayload);
      
      if (response.status !== 'success') {
        throw new Error(response.message || 'Failed to start timer');
      }

      const now = new Date();
      const timerState = {
        isActive: true,
        startTime: now.toISOString(),
        elapsedSeconds: 0,
        category,
        reason,
        comment,
        journeyId,
        allocatedId,
        fleetNo,
        vinNo,
        logId: response.data?.logId,
        timerData: response.data
      };

      // Save to AsyncStorage for persistence
      await AsyncStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify(timerState));

      // Start the interval
      const intervalId = setInterval(() => {
        const state = get();
        if (state.isActive && state.startTime) {
          const elapsed = Math.floor((Date.now() - new Date(state.startTime).getTime()) / 1000);
          set({ elapsedSeconds: elapsed });
        }
      }, 1000);

      set({ ...timerState, intervalId });

      console.log('✅ Timer started successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Failed to start timer:', error);
      throw error;
    }
  },

  // Stop Timer Action
  stopTimer: async (comment) => {
    try {
      const state = get();
      
      if (!state.isActive || !state.logId) {
        throw new Error('No active timer to stop');
      }

      console.log('⏹️ Stopping timer:', state.logId);

      // Call API to stop timer
      const apiPayload = {
        ...(comment && { comment })
      };

      const response = await apiPut(`/mobile/timer/${state.logId}/stop`, apiPayload);
      
      if (response.status !== 'success') {
        throw new Error(response.message || 'Failed to stop timer');
      }

      // Clear interval
      if (state.intervalId) {
        clearInterval(state.intervalId);
      }

      // Clear AsyncStorage
      await AsyncStorage.removeItem(TIMER_STORAGE_KEY);

      // Reset state
      const resetState = {
        isActive: false,
        startTime: null,
        elapsedSeconds: 0,
        category: null,
        reason: null,
        comment: null,
        journeyId: null,
        allocatedId: null,
        fleetNo: null,
        vinNo: null,
        logId: null,
        timerData: null,
        intervalId: null
      };

      set(resetState);

      console.log('✅ Timer stopped successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Failed to stop timer:', error);
      throw error;
    }
  },

  // Pause Timer (keeps the timer state but stops counting)
  pauseTimer: () => {
    const state = get();
    if (state.intervalId) {
      clearInterval(state.intervalId);
    }
    set({ intervalId: null });
    console.log('⏸️ Timer paused');
  },

  // Resume Timer (restarts counting from where it left off)
  resumeTimer: () => {
    const state = get();
    if (state.isActive && !state.intervalId) {
      const intervalId = setInterval(() => {
        const currentState = get();
        if (currentState.isActive && currentState.startTime) {
          const elapsed = Math.floor((Date.now() - new Date(currentState.startTime).getTime()) / 1000);
          set({ elapsedSeconds: elapsed });
        }
      }, 1000);
      
      set({ intervalId });
      console.log('▶️ Timer resumed');
    }
  },

  // Load Timer from AsyncStorage (app restart recovery)
  loadPersistedTimer: async () => {
    try {
      const savedTimer = await AsyncStorage.getItem(TIMER_STORAGE_KEY);
      
      if (savedTimer) {
        const timerState = JSON.parse(savedTimer);
        
        // Calculate current elapsed time
        if (timerState.startTime) {
          const elapsed = Math.floor((Date.now() - new Date(timerState.startTime).getTime()) / 1000);
          timerState.elapsedSeconds = elapsed;
        }

        // Restart the interval
        const intervalId = setInterval(() => {
          const state = get();
          if (state.isActive && state.startTime) {
            const elapsed = Math.floor((Date.now() - new Date(state.startTime).getTime()) / 1000);
            set({ elapsedSeconds: elapsed });
          }
        }, 1000);

        timerState.intervalId = intervalId;
        
        set(timerState);
        console.log('🔄 Timer restored from storage:', timerState);
        return timerState;
      }
      
      return null;
    } catch (error) {
      console.error('❌ Failed to load persisted timer:', error);
      return null;
    }
  },

  // Update timer state (for manual updates)
  updateTimer: (updates) => {
    set((state) => ({ ...state, ...updates }));
  },

  // Get formatted time string
  getFormattedTime: () => {
    const state = get();
    const seconds = state.elapsedSeconds;
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return {
      formatted: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`,
      hours,
      minutes,
      seconds: secs,
      totalSeconds: seconds
    };
  },

  // Clear all timer data
  clearTimer: async () => {
    const state = get();
    
    if (state.intervalId) {
      clearInterval(state.intervalId);
    }
    
    await AsyncStorage.removeItem(TIMER_STORAGE_KEY);
    
    set({
      isActive: false,
      startTime: null,
      elapsedSeconds: 0,
      category: null,
      reason: null,
      comment: null,
      journeyId: null,
      allocatedId: null,
      fleetNo: null,
      vinNo: null,
      logId: null,
      timerData: null,
      intervalId: null
    });
    
    console.log('🗑️ Timer cleared');
  }
}));

export default useTimerStore;