import { all, call, delay, put, takeEvery } from 'redux-saga/effects';
import { HOME_REDUCER } from '../SliceKey';
import {
  completeJourneyFailure,
  completeJourneySuccess,
  dropOffFailure,
  dropOffSuccess,
  getAllocatedLoadsFailure,
  getAllocatedLoadsSuccess,
  getControlRoomLoadLogsFailure,
  getControlRoomLoadLogsSuccess,
  getDriversFailure,
  getDriversSuccess,
  getJourneysFailure,
  getJourneysSuccess,
  pickUpFailure,
  pickUpSuccess,
  startJourneyFailure,
  startJourneySuccess,
  timerStartFailure,
  timerStartSuccess,
  timerStatusFailure,
  timerStatusSuccess,
  timerStopFailure,
  timerStopSuccess,
} from '../Reducers/HomeSlice';
import API from '../Services/HomeServices';
import { CONST } from '../../Config';

const getHomeDataSaga = function* getHomeDataSaga({ payload }) {
  try {
    const response = yield call(API.HomeData, payload);
    console.log(response, 'getHomeDataSagaresponseresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(getJourneysSuccess(response));
    } else {
      yield put(getJourneysFailure(response));
    }
  } catch (error) {
    console.log('getHomeDataSaga error:', error);
    yield put(getJourneysFailure(error));
  }
};

const getDriversSaga = function* getDriversSaga({ payload }) {
  try {
    const response = yield call(API.DriversData, payload);
    console.log(response, 'getDriversSagaresponseresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(getDriversSuccess(response));
    } else {
      yield put(getDriversFailure(response));
    }
  } catch (error) {
    yield put(getDriversFailure(error));
  }
};

const getAllocatedLoadsSaga = function* getAllocatedLoadsSaga({ payload }) {
  try {
    const response = yield call(API.AllocatedLoadsData, payload);
    console.log(response, 'getAllocatedLoadsSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(getAllocatedLoadsSuccess(response));
    } else {
      yield put(getAllocatedLoadsFailure(response));
    }
  } catch (error) {
    yield put(getAllocatedLoadsFailure(error));
  }
};
const startJourneySaga = function* startJourneySaga({ payload }) {
  try {
    const response = yield call(API.StartJourney, payload);
    console.log(response, 'startJourneySagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(startJourneySuccess(response));
    } else {
      yield put(startJourneyFailure(response));
    }
  } catch (error) {
    yield put(startJourneyFailure(error));
  }
};
const stopLogsSaga = function* stopLogsSaga({ payload }) {
  try {
    const response = yield call(API.StopLogs, payload);
    console.log(response, 'stopLogsSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(startJourneySuccess(response));
    } else {
      yield put(startJourneyFailure(response));
    }
  } catch (error) {
    yield put(startJourneyFailure(error));
  }
};
const timerStartSaga = function* timerStartSaga({ payload }) {
  try {
    const response = yield call(API.StartTimer, payload);
    console.log(response, 'timerStartSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(timerStartSuccess(response));
    } else {
      yield put(timerStartFailure(response));
    }
  } catch (error) {
    yield put(timerStartFailure(error));
  }
};

const timerStopSaga = function* timerStopSaga({ payload }) {
  try {
    const response = yield call(API.StopTimer, payload);
    console.log(response, 'timerStopSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(timerStopSuccess(response));
    } else {
      yield put(timerStopFailure(response));
    }
  } catch (error) {
    yield put(timerStopFailure(error));
  }
};
const timerStatusSaga = function* timerStatusSaga({ payload }) {
  try {
    const response = yield call(API.TimerStatus, payload);
    console.log(response, 'timerStatusSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(timerStatusSuccess(response));
    } else {
      yield put(timerStatusFailure(response));
    }
  } catch (error) {
    yield put(timerStatusFailure(error));
  }
};
const completeJourneySaga = function* completeJourneySaga({ payload }) {
  try {
    const response = yield call(API.CompleteJourney, payload);
    console.log(response, 'completeJourneySagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(completeJourneySuccess(response));
    } else {
      yield put(completeJourneyFailure(response));
    }
  } catch (error) {
    yield put(completeJourneyFailure(error));
  }
};
const getControlRoomLoadLogsSaga = function* getControlRoomLoadLogsSaga({
  payload,
}) {
  try {
    const response = yield call(API.GetControlRoomLoadLogs, payload);
    console.log(response, 'getControlRoomLoadLogsSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(getControlRoomLoadLogsSuccess(response));
    } else {
      yield put(getControlRoomLoadLogsFailure(response));
    }
  } catch (error) {
    yield put(getControlRoomLoadLogsFailure(error));
  }
};
const pickUpSaga = function* pickUpSaga({ payload }) {
  try {
    const response = yield call(API.PickUp, payload);
    console.log(response, 'pickUpSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(pickUpSuccess(response));
    } else {
      yield put(pickUpFailure(response));
    }
  } catch (error) {
    yield put(pickUpFailure(error));
  }
};
const DropSaga = function* DropSaga({ payload }) {
  try {
    const response = yield call(API.Drop, payload);
    console.log(response, 'pickUpSagaresponse');
    if (response?.status === CONST.SUCCESS) {
      yield put(dropOffSuccess(response));
    } else {
      yield put(dropOffFailure(response));
    }
  } catch (error) {
    yield put(dropOffFailure(error));
  }
};
function* homeSaga() {
  yield all([
    yield takeEvery(`${HOME_REDUCER}/getJourneysRequest`, getHomeDataSaga),
    yield takeEvery(`${HOME_REDUCER}/getDriversRequest`, getDriversSaga),
    yield takeEvery(
      `${HOME_REDUCER}/getAllocatedLoadsRequest`,
      getAllocatedLoadsSaga,
    ),
    yield takeEvery(
      `${HOME_REDUCER}/getControlRoomLoadLogsRequest`,
      getControlRoomLoadLogsSaga,
    ),
    yield takeEvery(`${HOME_REDUCER}/pickUpRequest`, pickUpSaga),
    yield takeEvery(`${HOME_REDUCER}/dropOffRequest`, DropSaga),
    yield takeEvery(`${HOME_REDUCER}/startJourneyRequest`, startJourneySaga),
    yield takeEvery(`${HOME_REDUCER}/stopLogsRequest`, stopLogsSaga),
    yield takeEvery(`${HOME_REDUCER}/timerStartRequest`, timerStartSaga),
    yield takeEvery(`${HOME_REDUCER}/timerStopRequest`, timerStopSaga),
    yield takeEvery(`${HOME_REDUCER}/timerStatusRequest`, timerStatusSaga),
    yield takeEvery(
      `${HOME_REDUCER}/completeJourneyRequest`,
      completeJourneySaga,
    ),
  ]);
}

export default homeSaga;
