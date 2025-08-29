import { combineReducers } from '@reduxjs/toolkit';
import homeReducer, { HOME_INITIAL_STATE, clearHomeMessage } from './HomeSlice';
import accountReducer, {
  ACCOUNT_INITIAL_STATE,
  deleteAccountRequest,
  deleteAccountSuccess,
} from './AccountSlice';
import authReducer, {
  AUTH_INITIAL_STATE,
  deleteAccRequestData,
  logoutRequest,
} from './AuthSlice';
import { AUTH_REDUCER, HOME_REDUCER } from '../SliceKey';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CONST } from '../../Config';

let appReducer = combineReducers({
  Home: homeReducer,
  Auth: authReducer,
  Account: accountReducer,
});
const rootReducer = (state, action) => {
  // Check for Auth logoutSuccess action type
  if (action.type === `${AUTH_REDUCER}/logoutSuccess`) {
    // AsyncStorage.removeItem(CONST.STORAGE.ISREMEMBERME)
    state = {
      Auth: AUTH_INITIAL_STATE,
      Home: HOME_INITIAL_STATE,
      Account: ACCOUNT_INITIAL_STATE,
    };
  }

  // Clear Home message when login is successful
  if (action.type === `${AUTH_REDUCER}/loginUserSuccess`) {
    console.log('Login success detected, clearing Home message');
    // Dispatch clearHomeMessage action
    const clearAction = {
      type: `${HOME_REDUCER}/clearHomeMessage`,
    };
    state = appReducer(state, clearAction);
  }

  return appReducer(state, action);
};

export default rootReducer;
