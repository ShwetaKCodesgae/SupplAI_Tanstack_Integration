// import { persistStore, persistReducer } from 'redux-persist';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import createSagaMiddleware from 'redux-saga';
// import { configureStore, applyMiddleware } from '@reduxjs/toolkit';
// // // --------------- ASSETS ---------------
// import rootSaga from './Sagas';
// import rootReducer from './Reducers';

// // Roor reducer with persist config
// const reducers = persistReducer(
//   {
//     key: 'root',
//     storage: AsyncStorage,
//     whitelist: ['Account', 'Auth', 'Home'],
//   },
//   rootReducer,
// );

// // Middlewares setup
// const sagaMiddleware = createSagaMiddleware();
// const middlewares = [];
// const enhancers = [];
// if (__DEV__) {
//   // middlewares.push(sagaMiddleware,logger); // With logger
//   middlewares.push(sagaMiddleware); // without logger
// } else {
//   middlewares.push(sagaMiddleware); // without logger
// }
// enhancers.push(applyMiddleware(...middlewares));

// // Create store ----->>>>>
// export const Store = configureStore({
//   reducer: reducers,
//   // enhancers: enhancers,
//   enhancers: getDefaultEnhancers => {
//     return getDefaultEnhancers().concat(enhancers);
//   },
//   middleware: getDefaultMiddleware =>
//     getDefaultMiddleware({ serializableCheck: false }),
//   // added to ristrict serialization error
// });

// // PersistStore contains all the data from store ----->>>>>
// export const Persistor = persistStore(Store);
// sagaMiddleware.run(rootSaga); // Run Saga

// // --------------- LIBRARIES ---------------
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import createSagaMiddleware from 'redux-saga';
import { configureStore, applyMiddleware } from '@reduxjs/toolkit';
// // --------------- ASSETS ---------------
import rootSaga from './Sagas';
import rootReducer from './Reducers';
// // Roor reducer with persist config
const createSagaMiddleware = require('redux-saga').default;

const reducers = persistReducer(
  {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['Account', 'Auth', 'Home'],
  },
  rootReducer,
); // Middlewares setup
const sagaMiddleware = createSagaMiddleware();
const middlewares = [];
const enhancers = [];
if (__DEV__) {
  middlewares.push(sagaMiddleware);
  // With logger
} else {
  middlewares.push(sagaMiddleware);
  // without logger
}
enhancers.push(applyMiddleware(...middlewares));
// Create store ----->>>>>
export const Store = configureStore({
  reducer: reducers,
  enhancers: getDefaultEnhancers => {
    return getDefaultEnhancers().concat(enhancers);
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false }),
  // added to ristrict serialization error
}); // PersistStore contains all the data from store ----->>>>>
export const Persistor = persistStore(Store);
sagaMiddleware.run(rootSaga); // Run Saga
