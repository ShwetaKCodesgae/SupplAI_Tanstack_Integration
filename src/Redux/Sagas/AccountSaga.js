import { all, call, delay, put, takeEvery } from 'redux-saga/effects';
import { ACCOUNT_REDUCER } from '../SliceKey';
import API from '../Services/AccountServices';
import { CONST } from '../../Config';
import {
  checkPlanStatusFailure,
  checkPlanStatusSuccess,
  deleteAccountFailure,
  deleteAccountSuccess,
  editPhoneNoFailure,
  editPhoneNoSuccess,
  editUserDetailsFailure,
  editUserDetailsSuccess,
  fetchAndRestoreFailure,
  fetchAndRestoreSuccess,
  getPlansFailure,
  getPlansSuccess,
  getUserDetailsFailure,
  getUserDetailsSuccess,
  logoutFailure,
  logoutSuccess,
  purchasePlanFailure,
  purchasePlanSuccess,
  verifyEditPhoneNoFailure,
  verifyEditPhoneNoSuccess,
} from '../Reducers/AccountSlice';

const userLogoutSaga = function* userLogoutSaga({ payload }) {
  try {
    const response = yield call(API.Logout, payload);
    console.log(
      response,
      'responseuserLogoutSaga',
      response?.status === CONST.SUCCESS,
    );
    if (response?.status === CONST.SUCCESS) {
      yield put(logoutSuccess(response));
    } else {
      yield put(logoutFailure(response));
    }
  } catch (error) {
    console.log(error, 'erroruserLogoutSaga');
    yield put(logoutFailure(error));
  }
};

const deleteAccountSaga = function* deleteAccountSaga({ payload }) {
  try {
    const response = yield call(API.DeleteAccount, payload);
    if (response?.status === CONST.SUCCESS) {
      yield put(deleteAccountSuccess(response));
    } else {
      yield put(deleteAccountFailure(response));
    }
  } catch (error) {
    yield put(deleteAccountFailure(error));
  }
};

const userAccountDetailsSaga = function* userAccountDetailsSaga({ payload }) {
  try {
    const response = yield call(API.UserAccountDetails, payload);
    if (response?.status === CONST.SUCCESS) {
      yield put(getUserDetailsSuccess(response));
    } else {
      yield put(getUserDetailsFailure(response));
    }
  } catch (error) {
    yield put(getUserDetailsFailure(error));
  }
};

function* accountSaga() {
  yield all([
    yield takeEvery(`${ACCOUNT_REDUCER}/logoutRequest`, userLogoutSaga),
    yield takeEvery(
      `${ACCOUNT_REDUCER}/deleteAccountRequest`,
      deleteAccountSaga,
    ),
    yield takeEvery(
      `${ACCOUNT_REDUCER}/getUserDetailsRequest`,
      userAccountDetailsSaga,
    ),
  ]);
}

export default accountSaga;
