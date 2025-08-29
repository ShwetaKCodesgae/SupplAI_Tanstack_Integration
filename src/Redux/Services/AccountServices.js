// import {CONST} from '../../Config';
import { Tools } from '../../Helpers';
import Ajax from './base';
import { CONST } from '../../Config';
import InternectCheck from '../../Components/Common/InternetCheck';

const BASE_URL = CONST.IS_DEVELOPING_MODE
  ? CONST.BASE_URL.DEV
  : CONST.BASE_URL.PROD;

export default {
  Logout: async ({ token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/logout', {
        method: 'PUT',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
        },
        // body: params.params
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  DeleteAccount: async ({ token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/deleteAccount', {
        method: 'DELETE',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
        },
        // body: params.params
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  UserAccountDetails: async ({ token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/getUserDetails', {
        method: 'GET',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
        },
        // body: params.params
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  EditUserDetails: async ({ params, token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/editUserDetails', {
        method: 'PUT',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
        },
        body: params,
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  EditPhoneNo: async ({ params, token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/sendOTP', {
        method: 'POST',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
        },
        body: params,
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  VerifyEditPhoneNo: async ({ params, token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/verifyOtp', {
        method: 'POST',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
          devicetoken: '123456',
          device: CONST.DEVICE_TYPE,
        },
        body: params,
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  Plans: async ({ token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/getPlans', {
        method: 'GET',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
          devicetoken: '123456',
          device: CONST.DEVICE_TYPE,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  CheckPlanStatus: async ({ token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/checkPlanStatus', {
        method: 'GET',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
          devicetoken: '123456',
          device: CONST.DEVICE_TYPE,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  PurchasePlan: async ({ params, token }) => {
    console.log(params, ' PurchasePlanparams');
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/purchasePlan', {
        method: 'POST',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
          devicetoken: '123456',
          device: CONST.DEVICE_TYPE,
        },
        body: params,
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  FetchAndRestore: async ({ params, token }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + 'profile/fetchAndRestore', {
        method: 'POST',
        headers: {
          // Accept: 'application/json',
          istestdata: CONST.IS_TESTDATA,
          authorization: 'Bearer ' + token,
          devicetoken: '123456',
          device: CONST.DEVICE_TYPE,
        },
        body: params,
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => data);
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
};
