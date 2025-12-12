import { NetworkType, Report, Status, TrafficType } from 'modules/conversions/constants';
import { actionTypes } from './action-types';

const getFilters = () => ({
  type: actionTypes.filters.GET_FILTERS,
});

const setStatus = (value: Status) => ({
  type: actionTypes.filters.SET_STATUS,
  payload: value,
});

const setNetworkType = (value: NetworkType) => ({
  type: actionTypes.filters.SET_NETWORK_TYPE,
  payload: value,
});

const setTrafficType = (value: TrafficType) => ({
  type: actionTypes.filters.SET_TRAFFIC_TYPE,
  payload: value,
});

const setReport = (value: Report) => ({
  type: actionTypes.filters.SET_REPORTS,
  payload: value,
});

const setReportsOpen = (value: boolean) => ({
  type: actionTypes.filters.SET_REPORTS_OPEN,
  payload: value,
});

const setSearch = (value: string) => ({
  type: actionTypes.filters.SET_SEARCH,
  payload: value,
});

export const filtersActions = {
  getFilters,
  setStatus,
  setNetworkType,
  setTrafficType,
  setReport,
  setReportsOpen,
  setSearch,
};
