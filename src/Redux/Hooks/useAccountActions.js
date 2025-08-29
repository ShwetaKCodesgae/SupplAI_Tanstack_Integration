import { useDispatch, useSelector } from 'react-redux';
import {
  checkPlanStatusRequest,
  deleteAccountRequest,
  editPhoneNoRequest,
  editUserDetailsRequest,
  fetchAndRestoreRequest,
  getPlansRequest,
  getUserDetailsRequest,
  logoutRequest,
  purchasePlanRequest,
  verifyEditPhoneNoRequest,
} from '../Reducers/AccountSlice';

// ACTIONS WILL BE CALLED FROM HERE
export const useAccountActions = () => {
  const dispatch = useDispatch();
  const state = useSelector(state => state);

  const userLogout = token => {
    dispatch(logoutRequest({ token }));
  };

  const deleteAccount = token => {
    dispatch(deleteAccountRequest({ token }));
  };

  const userAccountDetails = token => {
    dispatch(getUserDetailsRequest({ token }));
  };

  return {
    state,
    userLogout,
    deleteAccount,
    userAccountDetails,
  };
};
