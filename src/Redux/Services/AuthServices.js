import { Platform } from 'react-native';
import { CONST } from '../../Config';
import { Tools } from '../../Helpers';
import Ajax from './base';
import InternectCheck from '../../Components/Common/InternetCheck';
import { call } from 'redux-saga/effects';
// import { global } from '../../Helpers/global';

const BASE_URL = Tools.isTestEnvironment()
  ? CONST.BASE_URL.DEV
  : CONST.BASE_URL.PROD;
export default {
  RefreshToken: async ({ params }) => {
    const isConnected = await InternectCheck();
    if (isConnected) {
      console.log(params, 'RefreshTokenServices');
      const { platform } = params;
      return fetch(BASE_URL + `refreshtoken?platform=${platform}`, {
        method: 'GET',
        headers: {
          platform: CONST.DEVICE_TYPE,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  RegisterUser: async ({ params }) => {
    const { phone, email } = params ?? {};
    const isConnected = await InternectCheck();
    if (isConnected) {
      console.log(
        JSON.stringify(phone, email),
        'RegisterUserrrrrServices',
        BASE_URL + `driver/initiate-registration`,
      );
      return fetch(BASE_URL + `driver/initiate-registration`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, email }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  SendOTP: async ({ params }) => {
    const { phoneNumber } = params ?? {};
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `driver/send-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  VerifyOTP: async ({ params }) => {
    const { phoneNumber, otpCode } = params ?? {};
    const isConnected = await InternectCheck();
    console.log(phoneNumber, otpCode, 'phoneNumber, otpCode');
    if (isConnected) {
      return fetch(BASE_URL + `driver/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber, otpCode }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  SetPIN: async ({ params }) => {
    const { driverId, pin, password } = params ?? {};
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `driver/set-pin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ driverId, pin, password }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  LoginUser: async ({ params }) => {
    const { userCodeOrEmail, password } = params ?? {};
    const isConnected = await InternectCheck();
    if (isConnected) {
      console.log(
        JSON.stringify(userCodeOrEmail, password),
        'RegisterUserServices',
      );
      return fetch(BASE_URL + `driver/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          platform: CONST.DEVICE_TYPE,
        },
        body: JSON.stringify({ userCodeOrEmail, password }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },

  ForgotPassword: async ({ params }) => {
    const { phone, email } = params ?? {};
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `driver/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, email }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  ResetPassword: async ({ params }) => {
    const { phoneNumber, otpCode, newPassword } = params ?? {};
    console.log(
      phoneNumber,
      otpCode,
      newPassword,
      ' phoneNumber, otpCode, newPassword',
    );
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `driver/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber, otpCode, newPassword }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  ResendOTP: async ({ params }) => {
    const { phoneNumber } = params ?? {};
    const isConnected = await InternectCheck();
    if (isConnected) {
      return fetch(BASE_URL + `driver/resend-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber }),
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
  LogoutUser: async ({ token }) => {
    console.log('LogoutUser API called with token:', token);
    const isConnected = await InternectCheck();
    if (isConnected) {
      console.log('Making logout API call to:', BASE_URL + `driver/logout`);
      return fetch(BASE_URL + `driver/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          authorization: 'Bearer ' + token,
        },
      })
        .then(response => Ajax.handleResponse(response))
        .then(data => {
          if (data.status != CONST.SUCCESS) {
            return Promise.reject(data);
          }
          return data;
        });
    } else {
      return Promise.reject({ message: CONST.NO_INTERNET_MESSAGE });
    }
  },
};
