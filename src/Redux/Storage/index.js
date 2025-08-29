// import { MMKV } from 'react-native-mmkv';

// const storage = new MMKV();

// export const reduxStorage = {
//   setItem: (key, value) => {
//     storage.set(key, value);
//     return Promise.resolve(true);
//   },
//   getItem: key => {
//     const value = storage.getString(key);
//     return Promise.resolve(value);
//   },
//   removeItem: key => {
//     storage.delete(key);
//     return Promise.resolve();
//   },
// };
import AsyncStorage from '@react-native-async-storage/async-storage';


export const Storage = {
  getItem: async key => {
    let item = await AsyncStorage.getItem(key);
    //You'd want to errorP check for failed JSON parsing...
    return JSON.parse(item);
  },
  setItem: async (key, value) => {
    return await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  removeItem: async key => {
    return await AsyncStorage.removeItem(key);
  },
};
// export const getToken = async () => {
//   const token = await AsyncStorage.getItem(Constants.STORAGE_KEY.TOKEN);
//   return token;
// };
