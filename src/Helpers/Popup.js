import * as React from 'react';

export const toastRef = React.createRef();

const success = (message) => {
  if (global._dropdownAlert && global._dropdownAlert.getQueueSize() > 0) {
    global._dropdownAlert.clearQueue()
  }
  global._dropdownAlert && global._dropdownAlert.alertWithType('success', 'Success', message);
}

const warn = (message) => {
  if (global._dropdownAlert && global._dropdownAlert.getQueueSize() > 0) {
    global._dropdownAlert.clearQueue()
  }
  global._dropdownAlert && global._dropdownAlert.alertWithType('warn', 'Warn', message);
}

const error = (message) => {
  if (global._dropdownAlert && global._dropdownAlert.getQueueSize() > 0) {
    global._dropdownAlert.clearQueue()
  }
  global._dropdownAlert && global._dropdownAlert.alertWithType('error', 'Error', message);
}


export default {
  success,
  warn,
  error,
};
