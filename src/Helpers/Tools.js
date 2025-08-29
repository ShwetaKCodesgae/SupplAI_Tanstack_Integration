
import moment from 'moment';
import { CONST } from '../Config';

/**
 * Return random number between inclusive and exclusive
 * @param {Number} length - exclusive length for randome number
 * @param {Boolean} countOne - add plus 1 count
 */
const getRandomNumber = (exclusiveLength = 1, countOne = false) => {
  if (countOne) {
    return Math.floor(Math.random() * exclusiveLength + 1);
  } else {
    return Math.floor(Math.random() * exclusiveLength);
  }
};

/**
 * Return a random UUID identifier (always generates random UUID )
 */
const getUUID = () => {
  var dt = new Date().getTime();
  var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
    /[xy]/g,
    function (c) {
      var r = (dt + Math.random() * 16) % 16 | 0;
      dt = Math.floor(dt / 16);
      return (c == 'x' ? r : (r & 0x3) | 0x8).toString(16);
    },
  );
  return uuid;
};

/**
 * Return a trimmed string by removing extra spaces
 * @param {String} text - message to be trimmed
 */
const trimString = text => {
  if (typeof text == 'string') {
    return text.replace(/\s+/g, ' ').trim();
  }
  return text;
};

/**
 * Return type of environemt TESTING  = true| PRODUCTION = false
 */
const isTestEnvironment = () => CONST.IS_DEVELOPING_MODE;

/**
 *  Returns an array with arrays of the given size
 *
 * @param {Array} myArray - data array to split
 * @param {Number} chunkSize - size of every group
 */
const chunkArray = (myArray, chunkSize) => {
  var index = 0;
  var arrayLength = myArray.length;
  var tempArray = [];

  for (index = 0; index < arrayLength; index += chunkSize) {
    // Do something if you want with the group
    tempArray.push(myArray.slice(index, index + chunkSize));
  }

  return tempArray;
};

const getHitSlop = (hitSlop = 5) => {
  return {
    top: hitSlop,
    bottom: hitSlop,
    right: hitSlop,
    left: hitSlop,
  };
};

/**
 * Format the given time into 00:00
 * @param {Number} seconds - value to test
 */
const formatTime = secs => {
  let minutes = Math.floor(secs / 60);
  let seconds = Math.ceil(secs - minutes * 60);

  if (seconds < 10) seconds = `0${seconds}`;

  return `${minutes}:${seconds}`;
};

const isVideo = mediaObjUrl => {
  return (
    ['flv', 'mp4', 'm3u8', 'ts', '3gp', 'mov', 'avi', 'wmv'].indexOf(
      mediaObjUrl?.split('.')?.pop() ?? '',
    ) > -1
  );
};

const videoExt = () => {
  return ['flv', 'mp4', 'm3u8', 'ts', '3gp', 'mov', 'avi', 'wmv'];
};
const isMusic = mediaObjUrl => {
  return (
    [
      'aif',
      'aiff',
      'au',
      'flac',
      'mp3',
      'snd',
      'wav',
      'w64',
      'mpeg',
      'ogg',
    ].indexOf(mediaObjUrl?.split('.')?.pop() ?? '') > -1
  );
};

const formatBytes = bytes => {
  return bytes / (1024 * 1024);
};

const fromNow = date => {
  var now = moment().format('DD/MM/YYYY HH:mm:ss');
  var then = moment(date).format('DD/MM/YYYY HH:mm:ss');

  var ms = moment.utc(
    moment(now, 'DD/MM/YYYY HH:mm:ss').diff(
      moment(then, 'DD/MM/YYYY HH:mm:ss'),
    ),
  );
  var d = moment.duration(ms);
  if (d?._data?.days > 7 || d?._data?.months >= 1 || d?._data?.years >= 1) {
    return moment(date).format('DD MMMM YYYY');
  } else if (d?._data?.days >= 1 && d?._data?.days <= 7) {
    return d?._data?.days + 'd ';
  } else if (d?._data?.hours >= 1 && d?._data?.hours <= 23) {
    return d?._data?.hours + 'h ';
  } else if (d?._data?.minutes > 1 && d?._data?.minutes <= 59) {
    return d?._data?.minutes + 'm ';
  } else if (d?._data?.seconds >= 1 && d?._data?.seconds <= 59) {
    return d?._data?.seconds + 's ';
  } else {
    return moment(date).format('DD MMMM YYYY');
  }
};

const fromatPrayerRequestTime = date => {
  var now = moment().format('DD/MM/YYYY HH:mm:ss');
  var then = moment(date).format('DD/MM/YYYY HH:mm:ss');

  var ms = moment.utc(
    moment(now, 'DD/MM/YYYY HH:mm:ss').diff(
      moment(then, 'DD/MM/YYYY HH:mm:ss'),
    ),
  );
  var d = moment.duration(ms);
  if (d?._data?.days > 7 || d?._data?.months >= 1 || d?._data?.years >= 1) {
    return moment(date).format('DD MMMM YYYY');
  } else if (d?._data?.days >= 1 && d?._data?.days <= 7) {
    return d?._data?.days + ' day ago';
  } else if (d?._data?.hours >= 1 && d?._data?.hours <= 23) {
    return d?._data?.hours + ' hour ago ';
  } else if (d?._data?.minutes >= 1 && d?._data?.minutes <= 59) {
    return d?._data?.minutes + ' minute ago ';
  } else if (d?._data?.seconds >= 1 && d?._data?.seconds <= 59) {
    return d?._data?.seconds + ' second ago ';
  } else {
    return moment(date).format('DD MMMM YYYY');
  }
};

const isUrlValid = url => {
  var res = url.match(
    /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g,
  );
  if (res == null) return false;
  else return true;
};

export default {
  getRandomNumber,
  getUUID,
  trimString,
  isTestEnvironment,
  chunkArray,
  getHitSlop,
  formatTime,
  isVideo,
  formatBytes,
  fromNow,
  isMusic,
  isUrlValid,
  videoExt,
  fromatPrayerRequestTime,
};
