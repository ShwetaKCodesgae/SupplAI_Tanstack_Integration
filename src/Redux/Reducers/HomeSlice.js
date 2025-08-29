import { createSlice } from '@reduxjs/toolkit';
import { HOME_REDUCER } from '../SliceKey';
import { CONST } from '../../Config';

const NULL = null;
const SUCCESS = true;
const FAIL = false;
export const HOME_INITIAL_STATE = {};
export const homeSlice = createSlice({
  name: HOME_REDUCER,
  initialState: HOME_INITIAL_STATE,
  reducers: {
    //Get Home Data
    getJourneysRequest: state => {
      return { ...state, isGetJourneys: NULL, homeData: NULL };
    },
    getJourneysSuccess: (state, action) => {
      return {
        ...state,
        isGetJourneys: SUCCESS,
        homeData: action.payload?.data,
        homeMetaData: action.payload?.metadata?.filterApplied,
        message: action.payload.message,
      };
    },
    getJourneysFailure: (state, action) => {
      return {
        ...state,
        isGetJourneys: FAIL,
        homeData: action.payload,
        homeMetaData: action.payload?.metadata?.filterApplied,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Get Drivers
    getDriversRequest: state => {
      return { ...state, isGetDrivers: NULL, driversData: NULL };
    },
    getDriversSuccess: (state, action) => {
      return {
        ...state,
        isGetDrivers: SUCCESS,
        driversData: action.payload?.data,
        message: action.payload.message,
      };
    },
    getDriversFailure: (state, action) => {
      return {
        ...state,
        isGetDrivers: FAIL,
        driversData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Get AllocatedLoads
    getAllocatedLoadsRequest: state => {
      return { ...state, isgetAllocatedLoads: NULL, allocatedLoadsData: NULL };
    },
    getAllocatedLoadsSuccess: (state, action) => {
      return {
        ...state,
        isgetAllocatedLoads: SUCCESS,
        allocatedLoadsData: action.payload?.data,
        message: action.payload.message,
      };
    },
    getAllocatedLoadsFailure: (state, action) => {
      return {
        ...state,
        isGetDrivers: FAIL,
        allocatedLoadsData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Start Journey
    startJourneyRequest: state => {
      return { ...state, isStartJourney: NULL, startJoureyData: NULL };
    },
    startJourneySuccess: (state, action) => {
      return {
        ...state,
        isStartJourney: SUCCESS,
        startJoureyData: action.payload?.data,
        message: action.payload.message,
      };
    },
    startJourneyFailure: (state, action) => {
      return {
        ...state,
        isStartJourney: FAIL,
        startJoureyData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Clear Home Message
    clearHomeMessage: state => {
      return {
        ...state,
        message: null,
      };
    },

    //Get ControlRoom LoadLogs
    getControlRoomLoadLogsRequest: state => {
      return {
        ...state,
        isGetControlRoomLoadLogs: NULL,
        controlRoomLoadLogsData: NULL,
      };
    },
    getControlRoomLoadLogsSuccess: (state, action) => {
      return {
        ...state,
        isGetControlRoomLoadLogs: SUCCESS,
        controlRoomLoadLogsData: action.payload?.data,
        message: action.payload.message,
      };
    },
    getControlRoomLoadLogsFailure: (state, action) => {
      return {
        ...state,
        isGetControlRoomLoadLogs: FAIL,
        controlRoomLoadLogsData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Pick UP
    pickUpRequest: state => {
      return {
        ...state,
        isPickUp: NULL,
        pickupData: NULL,
      };
    },
    pickUpSuccess: (state, action) => {
      return {
        ...state,
        isPickUp: SUCCESS,
        pickupData: action.payload?.data,
        pickupmessage: action.payload.message,
      };
    },
    pickUpFailure: (state, action) => {
      return {
        ...state,
        isPickUp: FAIL,
        pickupData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        pickupmessage: action.payload.message,
      };
    },
    //Drop Off
    dropOffRequest: state => {
      return {
        ...state,
        isDropUp: NULL,
        dropOffData: NULL,
      };
    },
    dropOffSuccess: (state, action) => {
      return {
        ...state,
        isDropUp: SUCCESS,
        dropOffData: action.payload?.data,
        dropOffmessage: action.payload.message,
      };
    },
    dropOffFailure: (state, action) => {
      return {
        ...state,
        isDropUp: FAIL,
        dropOffData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        dropOffmessage: action.payload.message,
      };
    },

    //Stop logs
    stopLogsRequest: state => {
      return {
        ...state,
        isLoggedStops: NULL,
        stopLogsData: NULL,
      };
    },
    stopLogsSuccess: (state, action) => {
      return {
        ...state,
        isLoggedStops: SUCCESS,
        stopLogsData: action.payload?.data,
        message: action.payload.message,
      };
    },
    stopLogsFailure: (state, action) => {
      return {
        ...state,
        isLoggedStops: FAIL,
        stopLogsData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Timer start
    timerStartRequest: state => {
      return {
        ...state,
        isTimerStarted: NULL,
        timerStartData: NULL,
      };
    },
    timerStartSuccess: (state, action) => {
      return {
        ...state,
        isTimerStarted: SUCCESS,
        timerStartData: action.payload?.data,
        timerStartMsg: action.payload?.message,
        logId: action.payload?.data?.logId,
        message: action.payload.message,
      };
    },
    timerStartFailure: (state, action) => {
      return {
        ...state,
        isTimerStarted: FAIL,
        timerStartData: action.payload,
        timerStartMsg: action.payload?.message,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Timer stop
    timerStopRequest: state => {
      return {
        ...state,
        isTimerStoped: NULL,
        timerStopData: NULL,
      };
    },
    timerStopSuccess: (state, action) => {
      return {
        ...state,
        isTimerStoped: SUCCESS,
        timerStopData: action.payload?.data,
        timerStopMsg: action.payload?.message,
        message: action.payload.message,
      };
    },
    timerStopFailure: (state, action) => {
      return {
        ...state,
        isTimerStoped: FAIL,
        timerStopData: action.payload,
        timerStopMsg: action.payload?.message,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Timer status
    timerStatusRequest: state => {
      return {
        ...state,
        isTimerStatus: NULL,
        timerStatusData: NULL,
      };
    },
    timerStatusSuccess: (state, action) => {
      return {
        ...state,
        isTimerStatus: SUCCESS,
        timerStatusData: action.payload?.data,
        message: action.payload.message,
        logID: action.payload?.data?.logId,
      };
    },
    timerStatusFailure: (state, action) => {
      return {
        ...state,
        isTimerStatus: FAIL,
        timerStatusData: action.payload,
        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },

    //Timer status
    completeJourneyRequest: state => {
      return {
        ...state,
        isCompleteJourney: NULL,
        completeJourneyDataa: NULL,
      };
    },
    completeJourneySuccess: (state, action) => {
      return {
        ...state,
        isCompleteJourney: SUCCESS,
        completeJourneyDataa: action.payload?.data,
        completeJourneyMessage: action.payload.message,
      };
    },
    completeJourneyFailure: (state, action) => {
      return {
        ...state,
        isCompleteJourney: FAIL,
        completeJourneyDataa: action.payload,
        completeJourneyMessage: action.payload.message,

        isAutoLogout:
          action.payload.message === CONST.SESSION_EXPIRED ? true : false,
        message: action.payload.message,
      };
    },
  },
});

export const {
  getJourneysRequest,
  getJourneysSuccess,
  getJourneysFailure,

  getDriversRequest,
  getDriversSuccess,
  getDriversFailure,

  getAllocatedLoadsRequest,
  getAllocatedLoadsSuccess,
  getAllocatedLoadsFailure,

  startJourneyRequest,
  startJourneySuccess,
  startJourneyFailure,

  clearHomeMessage,

  getControlRoomLoadLogsRequest,
  getControlRoomLoadLogsSuccess,
  getControlRoomLoadLogsFailure,

  pickUpRequest,
  pickUpSuccess,
  pickUpFailure,

  stopLogsRequest,
  stopLogsSuccess,
  stopLogsFailure,

  dropOffRequest,
  dropOffSuccess,
  dropOffFailure,

  timerStartRequest,
  timerStartSuccess,
  timerStartFailure,

  timerStopRequest,
  timerStopSuccess,
  timerStopFailure,

  timerStatusRequest,
  timerStatusSuccess,
  timerStatusFailure,

  completeJourneyRequest,
  completeJourneySuccess,
  completeJourneyFailure,
} = homeSlice.actions;
const homeReducer = homeSlice.reducer;
export default homeReducer;
