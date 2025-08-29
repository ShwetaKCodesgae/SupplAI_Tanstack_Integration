import { createSlice } from '@reduxjs/toolkit';
import { AUTH_REDUCER } from '../SliceKey';
import { CONST } from '../../Config';

const NULL = null;
const SUCCESS = true;
const FAIL = false;
export const AUTH_INITIAL_STATE = {
  isLoginData: false,
  isAutoLogout: false,
  businessUrl: '',
  isUserLogout: false,
};
export const authSlice = createSlice({
  name: AUTH_REDUCER,
  initialState: AUTH_INITIAL_STATE,
  reducers: {
    //Refresh Token
    getRefreshTokenRequest: state => {
      return { ...state, isRefreshToken: NULL, refreshTokenData: NULL };
    },
    getRefreshTokenSuccess: (state, action) => {
      return {
        ...state,
        isRefreshToken: SUCCESS,
        refreshTokenData: action.payload,
      };
    },
    getRefreshTokenFailure: (state, action) => {
      return {
        ...state,
        isRefreshToken: FAIL,
        refreshTokenData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },
    registerUserRequest: state => {
      return { ...state, isUserRegistered: NULL, registerUserData: NULL };
    },
    registerUserSuccess: (state, action) => {
      return {
        ...state,
        isUserRegistered: SUCCESS,
        registerUserData: action.payload,
        message: action.payload.message,
      };
    },
    registerUserFailure: (state, action) => {
      return {
        ...state,
        isUserRegistered: FAIL,
        registerUserData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },
    loginUserRequest: state => {
      return { ...state, isUserloggedIn: NULL, loginUserData: NULL };
    },
    loginUserSuccess: (state, action) => {
      return {
        ...state,
        isUserloggedIn: SUCCESS,
        loginUserData: action.payload,
        userName: action.payload?.data?.driver?.driverName,
        driverId: action.payload?.data?.driver?.id,
        driverUid: action.payload?.data?.driver?.driverUid,
        initialtoken: action.payload.data?.token,
        message: action.payload.message,
      };
    },
    loginUserFailure: (state, action) => {
      return {
        ...state,
        isUserloggedIn: FAIL,
        loginUserData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    sendOTPRequest: state => {
      return { ...state, isOTPSent: NULL, sendOTPData: NULL };
    },
    sendOTPSuccess: (state, action) => {
      return {
        ...state,
        isOTPSent: SUCCESS,
        sendOTPData: action.payload,
        message: action.payload.message,
      };
    },
    sendOTPFailure: (state, action) => {
      return {
        ...state,
        isOTPSent: FAIL,
        sendOTPData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    verifyOTPRequest: state => {
      return { ...state, isOTPVerified: NULL, verifyOTPData: NULL };
    },
    verifyOTPSuccess: (state, action) => {
      return {
        ...state,
        isOTPVerified: SUCCESS,
        verifyOTPData: action.payload,
        message: action.payload.message,
      };
    },
    verifyOTPFailure: (state, action) => {
      return {
        ...state,
        isOTPVerified: FAIL,
        verifyOTPData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    setPINRequest: state => {
      return { ...state, isPINSent: NULL, setPINData: NULL };
    },
    setPINSuccess: (state, action) => {
      return {
        ...state,
        isPINSent: SUCCESS,
        setPINData: action.payload,
        message: action.payload.message,
      };
    },
    setPINFailure: (state, action) => {
      return {
        ...state,
        isPINSent: FAIL,
        setPINData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    forgotPasswordRequest: state => {
      return { ...state, isForgotPassword: NULL, forgotPasswordData: NULL };
    },
    forgotPasswordSuccess: (state, action) => {
      return {
        ...state,
        isForgotPassword: SUCCESS,
        forgotPasswordData: action.payload,
        message: action.payload.message,
      };
    },
    forgotPasswordFailure: (state, action) => {
      return {
        ...state,
        isForgotPassword: FAIL,
        forgotPasswordData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    resetPasswordRequest: state => {
      return { ...state, isPasswordReset: NULL, resetPasswordData: NULL };
    },
    resetPasswordSuccess: (state, action) => {
      return {
        ...state,
        isPasswordReset: SUCCESS,
        resetPasswordData: action.payload,
        message: action.payload.message,
      };
    },
    resetPasswordFailure: (state, action) => {
      return {
        ...state,
        isPasswordReset: FAIL,
        resetPasswordData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    resendOTPRequest: state => {
      return { ...state, isOTPResend: NULL, resendOTPData: NULL };
    },
    resendOTPSuccess: (state, action) => {
      return {
        ...state,
        isOTPResend: SUCCESS,
        resendOTPData: action.payload,
        message: action.payload.message,
      };
    },
    resendOTPFailure: (state, action) => {
      return {
        ...state,
        isOTPResend: FAIL,
        resendOTPData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },
    resetAuthState: state => {
      return {
        ...AUTH_INITIAL_STATE,
      };
    },

    //Logout User
    logoutRequest: state => {
      console.log(
        'logoutRequest reducer called, resetting isUserLogout to NULL',
      );
      return { ...state, isUserLogout: NULL, logoutData: NULL };
    },
    logoutSuccess: (state, action) => {
      console.log('logoutSuccess reducer called with:', action.payload);
      return {
        ...state,
        isUserLogout: SUCCESS,
        logoutData: action.payload,
        message: action.payload?.message || 'Logout successful',
      };
    },
    logoutFailure: (state, action) => {
      console.log('logoutFailure reducer called with:', action.payload);
      return {
        ...state,
        isUserLogout: FAIL,
        logoutData: action.payload,
        message: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },
  },
});

export const {
  getRefreshTokenRequest,
  getRefreshTokenSuccess,
  getRefreshTokenFailure,

  registerUserRequest,
  registerUserSuccess,
  registerUserFailure,

  loginUserRequest,
  loginUserSuccess,
  loginUserFailure,

  sendOTPRequest,
  sendOTPSuccess,
  sendOTPFailure,

  verifyOTPRequest,
  verifyOTPSuccess,
  verifyOTPFailure,

  setPINRequest,
  setPINSuccess,
  setPINFailure,

  forgotPasswordRequest,
  forgotPasswordSuccess,
  forgotPasswordFailure,

  resetPasswordRequest,
  resetPasswordSuccess,
  resetPasswordFailure,

  resendOTPRequest,
  resendOTPSuccess,
  resendOTPFailure,

  resetAuthState,

  logoutRequest,
  logoutSuccess,
  logoutFailure,
} = authSlice.actions;
const authReducer = authSlice.reducer;
export default authReducer;
