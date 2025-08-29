import { all, call, delay, put, takeEvery } from 'redux-saga/effects';
import { AUTH_REDUCER } from '../SliceKey';
import { getCatsFailure, getCatsSuccess } from '../Reducers/HomeSlice';
import API from '../Services/AuthServices';
import {
  forgotPasswordFailure,
  forgotPasswordSuccess,
  getIndustryListFailure,
  getIndustryListSuccess,
  getRefreshTokenFailure,
  getRefreshTokenSuccess,
  loginUserFailure,
  loginUserSuccess,
  logoutFailure,
  logoutSuccess,
  registerUserFailure,
  registerUserSuccess,
  resendOTPFailure,
  resendOTPSuccess,
  resetPasswordFailure,
  resetPasswordSuccess,
  sendOTPFailure,
  sendOTPSuccess,
  setPINFailure,
  setPINSuccess,
  verifyOTPFailure,
  verifyOTPSuccess,
} from '../Reducers/AuthSlice';
import { CONST } from '../../Config';

const getRefreshTokenSaga = function* getRefreshTokenSaga({ payload }) {
  try {
    const response = yield call(API.RefreshToken, payload);
    console.log(response, 'getRefreshTokenSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(getRefreshTokenSuccess(response));
    } else {
      yield put(getRefreshTokenFailure(response));
    }
  } catch (error) {
    console.log(error, 'dsufhisudgd');
    yield put(getRefreshTokenFailure(error));
  }
};
const registerUserSaga = function* registerUserSaga({ payload }) {
  try {
    const response = yield call(API.RegisterUser, payload);
    console.log('registerUserSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(registerUserSuccess(response));
    } else {
      yield put(registerUserFailure(response));
    }
  } catch (error) {
    yield put(registerUserFailure(error));
  }
};
const loginUserSaga = function* loginUserSaga({ payload }) {
  try {
    const response = yield call(API.LoginUser, payload);
    console.log('registerUserSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(loginUserSuccess(response));
    } else {
      yield put(loginUserFailure(response));
    }
  } catch (error) {
    yield put(loginUserFailure(error));
  }
};
const sendOTPSaga = function* sendOTPSaga({ payload }) {
  try {
    const response = yield call(API.SendOTP, payload);
    console.log('registerUserSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(sendOTPSuccess(response));
    } else {
      yield put(sendOTPFailure(response));
    }
  } catch (error) {
    yield put(sendOTPFailure(error));
  }
};
const verifyOTPSaga = function* verifyOTPSaga({ payload }) {
  try {
    const response = yield call(API.VerifyOTP, payload);
    console.log('verifyOTPSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(verifyOTPSuccess(response));
    } else {
      yield put(verifyOTPFailure(response));
    }
  } catch (error) {
    yield put(verifyOTPFailure(error));
  }
};

const setPINSaga = function* setPINSaga({ payload }) {
  try {
    const response = yield call(API.SetPIN, payload);
    console.log('setPINSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(setPINSuccess(response));
    } else {
      yield put(setPINFailure(response));
    }
  } catch (error) {
    yield put(setPINFailure(error));
  }
};

const forgotPasswordSaga = function* forgotPasswordSaga({ payload }) {
  try {
    const response = yield call(API.ForgotPassword, payload);
    console.log('forgotPasswordSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(forgotPasswordSuccess(response));
    } else {
      yield put(forgotPasswordFailure(response));
    }
  } catch (error) {
    yield put(forgotPasswordFailure(error));
  }
};
const resetPasswordSaga = function* resetPasswordSaga({ payload }) {
  try {
    const response = yield call(API.ResetPassword, payload);
    console.log('resetPasswordSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(resetPasswordSuccess(response));
    } else {
      yield put(resetPasswordFailure(response));
    }
  } catch (error) {
    yield put(resetPasswordFailure(error));
  }
};
const resendOTPSaga = function* resendOTPSaga({ payload }) {
  try {
    const response = yield call(API.ResendOTP, payload);
    console.log('resendOTPSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      yield put(resendOTPSuccess(response));
    } else {
      yield put(resendOTPFailure(response));
    }
  } catch (error) {
    yield put(resendOTPFailure(error));
  }
};
const logoutUserSaga = function* logoutUserSaga({ payload }) {
  try {
    console.log('logoutUserSaga called with payload:', payload);
    const response = yield call(API.LogoutUser, payload);
    console.log('logoutUserSaga response:', response);

    if (response?.status === CONST.SUCCESS) {
      console.log('Logout successful, dispatching logoutSuccess');
      yield put(logoutSuccess(response));
    } else {
      console.log('Logout failed, dispatching logoutFailure');
      yield put(logoutFailure(response));
    }
  } catch (error) {
    console.log('Logout saga error:', error);
    yield put(logoutFailure(error));
  }
};

function* authSaga() {
  yield all([
    yield takeEvery(
      `${AUTH_REDUCER}/getRefreshTokenRequest`,
      getRefreshTokenSaga,
    ),
    yield takeEvery(`${AUTH_REDUCER}/registerUserRequest`, registerUserSaga),
    yield takeEvery(`${AUTH_REDUCER}/loginUserRequest`, loginUserSaga),
    yield takeEvery(`${AUTH_REDUCER}/sendOTPRequest`, sendOTPSaga),
    yield takeEvery(`${AUTH_REDUCER}/verifyOTPRequest`, verifyOTPSaga),
    yield takeEvery(`${AUTH_REDUCER}/setPINRequest`, setPINSaga),
    yield takeEvery(
      `${AUTH_REDUCER}/forgotPasswordRequest`,
      forgotPasswordSaga,
    ),
    yield takeEvery(`${AUTH_REDUCER}/resetPasswordRequest`, resetPasswordSaga),
    yield takeEvery(`${AUTH_REDUCER}/resendOTPRequest`, resendOTPSaga),
    yield takeEvery(`${AUTH_REDUCER}/logoutRequest`, logoutUserSaga),
  ]);
}

export default authSaga;
