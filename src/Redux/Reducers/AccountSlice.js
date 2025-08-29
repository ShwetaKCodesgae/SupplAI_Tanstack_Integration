import { createSlice } from '@reduxjs/toolkit';
import { ACCOUNT_REDUCER } from '../SliceKey';
import { CONST } from '../../Config';
import { AUTH_INITIAL_STATE } from './AuthSlice';
import { HOME_INITIAL_STATE } from './HomeSlice';

const NULL = null;
const SUCCESS = true;
const FAIL = false;
export const ACCOUNT_INITIAL_STATE = {
  isUserLogout: NULL,
};
export const accountSlice = createSlice({
  name: ACCOUNT_REDUCER,
  initialState: ACCOUNT_INITIAL_STATE,
  reducers: {
    //Logout User
    logoutRequest: state => {
      return { ...state, isUserLogout: NULL, logoutData: NULL };
    },
    logoutSuccess: (state, action) => {
      console.log(state, 'gdfdhfgsdh', action);
      return {
        ...state,
        isUserLogout: SUCCESS,
        // logoutData: action.payload,
        message: action.payload.message,
      };
    },
    logoutFailure: (state, action) => {
      return {
        ...state,
        isUserLogout: FAIL,
        logoutData: action.payload,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    //Delete User
    deleteAccountRequest: state => {
      return { ...state, isAccountDeleted: NULL, deletedAccountData: NULL };
    },
    deleteAccountSuccess: (state, action) => {
      return {
        ...state,
        isAccountDeleted: SUCCESS,
        deletedAccountData: action.payload,
        message: action.payload.message,
      };
    },
    deleteAccountFailure: (state, action) => {
      return {
        ...state,
        isAccountDeleted: FAIL,
        deletedAccountData: action.payload,
        error: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },

    //Get User Details
    getUserDetailsRequest: state => {
      return { ...state, isUserDetails: NULL, userDetails: NULL };
    },
    getUserDetailsSuccess: (state, action) => {
      return {
        ...state,
        isUserDetails: SUCCESS,
        isUserLogout: NULL,
        userDetails: action.payload?.data.userInfo,
        message: action.payload.message,
      };
    },
    getUserDetailsFailure: (state, action) => {
      return {
        ...state,
        isUserDetails: FAIL,
        userDetails: action.payload,
        error: action.payload.message,
        // isAutoLogout: action.payload.message === CONST.SESSION_EXPIRED ? true : false
      };
    },
  },
});

export const {
  logoutRequest,
  logoutSuccess,
  logoutFailure,

  deleteAccountRequest,
  deleteAccountSuccess,
  deleteAccountFailure,

  getUserDetailsRequest,
  getUserDetailsSuccess,
  getUserDetailsFailure,
} = accountSlice.actions;
const accountReducer = accountSlice.reducer;
export default accountReducer;
