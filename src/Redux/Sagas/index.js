import { all } from 'redux-saga/effects';
import homeSaga from './HomeSaga';
import authSaga from './AuthSaga';
import accountSaga from './AccountSaga';

//Main Root Saga
const rootSaga = function* rootSaga() {
  yield all([homeSaga(), authSaga(), accountSaga()]);
};
export default rootSaga;
