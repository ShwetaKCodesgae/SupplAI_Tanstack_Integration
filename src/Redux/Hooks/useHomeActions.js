import { useDispatch } from 'react-redux';
import {
  completeJourneyRequest,
  dropOffRequest,
  getAllocatedLoadsRequest,
  getControlRoomLoadLogsRequest,
  getDriversRequest,
  getJourneysRequest,
  pickUpRequest,
  startJourneyRequest,
  stopLogsRequest,
  timerStartRequest,
  timerStatusRequest,
  timerStopRequest,
} from '../Reducers/HomeSlice';

// ACTIONS WILL BE CALLED FROM HERE
export const useHomeActions = () => {
  const dispatch = useDispatch();

  const fetchHomeData = (params, token) => {
    dispatch(getJourneysRequest({ params, token }));
  };

  const fetchDriversData = (params, token) => {
    dispatch(getDriversRequest({ params, token }));
  };

  const fetchAllocatedLoadsData = (params, token) => {
    dispatch(getAllocatedLoadsRequest({ params, token }));
  };

  const fetchStartJourneyData = (params, token) => {
    dispatch(startJourneyRequest({ params, token }));
  };

  const fetchControlRoomLoadLogsData = (params, token) => {
    dispatch(getControlRoomLoadLogsRequest({ params, token }));
  };

  const fetchPickUpData = (params, token) => {
    dispatch(pickUpRequest({ params, token }));
  };

  const stopLogsData = (params, token) => {
    dispatch(stopLogsRequest({ params, token }));
  };

  const fetchDropOffData = (params, token) => {
    dispatch(dropOffRequest({ params, token }));
  };

  const timerStartData = (params, token) => {
    dispatch(timerStartRequest({ params, token }));
  };

  const timerStopData = (params, token) => {
    dispatch(timerStopRequest({ params, token }));
  };

  const timerStatusData = token => {
    dispatch(timerStatusRequest({ token }));
  };
  const fetchcompleteJourneyData = (params, token) => {
    dispatch(completeJourneyRequest({ params, token }));
  };
  return {
    fetchHomeData,
    fetchDriversData,
    fetchAllocatedLoadsData,
    fetchStartJourneyData,
    fetchControlRoomLoadLogsData,
    fetchPickUpData,
    stopLogsData,
    fetchDropOffData,
    timerStartData,
    timerStopData,
    timerStatusData,
    fetchcompleteJourneyData,
  };
};
