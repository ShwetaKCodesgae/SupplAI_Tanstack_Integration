import { useDispatch } from 'react-redux';
import {
  forgotPasswordRequest,
  getRefreshTokenRequest,
  loginUserRequest,
  logoutRequest,
  registerUserRequest,
  resendOTPRequest,
  resetAuthState,
  resetPasswordRequest,
  sendOTPRequest,
  setPINRequest,
  verifyOTPRequest,
} from '../Reducers/AuthSlice';

// ACTIONS WILL BE CALLED FROM HERE
export const useAuthActions = () => {
  const dispatch = useDispatch();

  const fetchRefreshTokenData = params => {
    dispatch(getRefreshTokenRequest({ params }));
  };
  const registerUser = params => {
    dispatch(registerUserRequest({ params }));
  };
  const loginUser = params => {
    dispatch(loginUserRequest({ params }));
  };
  const sendOTP = params => {
    dispatch(sendOTPRequest({ params }));
  };
  const verifyOTP = params => {
    dispatch(verifyOTPRequest({ params }));
  };
  const setPIN = params => {
    dispatch(setPINRequest({ params }));
  };
  const forgotPassword = params => {
    dispatch(forgotPasswordRequest({ params }));
  };
  const resetPassword = params => {
    dispatch(resetPasswordRequest({ params }));
  };
  const resendOTP = params => {
    dispatch(resendOTPRequest({ params }));
  };
  const resetAuth = () => {
    dispatch(resetAuthState());
  };

  const logoutUser = token => {
    console.log('logoutUser called with token:', token);
    console.log('Dispatching logoutRequest action');
    dispatch(logoutRequest({ token }));
  };
  return {
    fetchRefreshTokenData,
    registerUser,
    loginUser,
    sendOTP,
    verifyOTP,
    setPIN,
    forgotPassword,
    resetPassword,
    resendOTP,
    resetAuth,
    logoutUser,
  };
};
