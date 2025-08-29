// import {CONST} from '../../Config';
import Ajax from './base';
import { CONST } from '../../Config';
import InternectCheck from '../../Components/Common/InternetCheck';

const BASE_URL = CONST.IS_DEVELOPING_MODE
  ? CONST.BASE_URL.DEV
  : CONST.BASE_URL.PROD;
export default {
  HomeData: async ({ params, token }) => {
    const { status } = params;
    console.log(params, 'asdasfasfHomeData');
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `getJourneys?status=${status}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          // istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  DriversData: async ({ params, token }) => {
    console.log(params, 'DriversDataparams', token);
    const { id } = params;
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `getDrivers?id=${id}`, {
        method: 'GET',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  AllocatedLoadsData: async ({ params, token }) => {
    console.log(params, 'AllocatedLoadsDataparams', token);
    const { journeyId } = params;
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `getAllocatedLoads?journeyId=${journeyId}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          authorization: 'Bearer ' + token,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  GetControlRoomLoadLogs: async ({ params, token }) => {
    console.log(params, 'AllocatedLoadsDataparams', token);
    const { journeyId } = params;
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `getControlRoomLoadLogs?journeyId=${journeyId}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          authorization: 'Bearer ' + token,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  StartJourney: async ({ params, token }) => {
    console.log(params, 'StartJourneyDataparams', token);
    const { id } = params;
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/journey/${id}/start`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          authorization: 'Bearer ' + token,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  StopLogs: async ({ params, token }) => {
    console.log(params, 'StopLogsDataparams', token);
    const {
      journeyId,
      category,
      reason,
      comment,
      startTime,
      endTime,
      fleetNo,
      vinNo,
    } = params;
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/stop/log`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          journeyId,
          category,
          reason,
          comment,
          startTime,
          endTime,
          fleetNo,
          vinNo,
        }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  PickUp: async ({ params, token }) => {
    const {
      actualPickupTime,
      notes,
      odometerReading,
      pickUpFlag,
      loadStatus,
      id,
    } = params;
    let obj = {
      actualPickupTime,
      notes,
      odometerReading,
      pickUpFlag,
      loadStatus,
    };
    console.log(
      obj,
      'AllocatedLoadsDataparamsPickUp',
      BASE_URL + `mobile/load/${id}/pickup`,
    );
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/load/${id}/pickup`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          actualPickupTime,
          notes,
          odometerReading,
          pickUpFlag,
          loadStatus,
        }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  Drop: async ({ params, token }) => {
    const {
      id,
      actualDropTime,
      notes,
      odometerReading,
      dropOffFlag,
      loadStatus,
    } = params;
    console.log(params, 'AllocatedLoadsDataparamsDrop', token);
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/load/${id}/drop`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          actualDropTime,
          notes,
          odometerReading,
          dropOffFlag,
          loadStatus,
        }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  StartTimer: async ({ params, token }) => {
    const {
      journeyId,
      allocatedId,
      category,
      reason,
      comment,
      fleetNo,
      vinNo,
      logLevel,
    } = params;

    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/timer/start`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          journeyId,
          allocatedId,
          category,
          reason,
          comment,
          fleetNo,
          vinNo,
          logLevel,
        }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  StopTimer: async ({ params, token }) => {
    const { comment, id } = params;
    console.log(params, 'StopTimerServicesparams', token);
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/timer/${id}/stop`, {
        method: 'PUT',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          comment,
        }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  TimerStatus: async ({ token }) => {
    console.log('TimerStatusServicesparams', token);
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/timer/status`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          authorization: 'Bearer ' + token,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  CompleteJourney: async ({ params, token }) => {
    const { actualEndTime, notes, id } = params;
    console.log(params, 'CompleteJourneyervicesparams', token);
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `mobile/journey/${id}/complete`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          actualEndTime,
          notes,
        }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
};
