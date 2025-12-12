import { Action } from 'common/interfaces/root';
import { Report, NetworkType, Status, TrafficType } from 'modules/conversions/constants';
import { actionTypes } from '../actions/action-types';

const initialState: Conversions.Filters.FilterState = {
  status: Status.Ordered,
  networkType: NetworkType.Amazon,
  trafficType: TrafficType.Google,
  report: Report['Fee Earnings'],
  reportsOpen: false,
  search: '',
};

export default (
  state: Conversions.Filters.FilterState = initialState,
  { type, payload }: Action
): Conversions.Filters.FilterState => {
  switch (type) {
    case actionTypes.filters.GET_FILTERS:
      return { ...state };
    case actionTypes.filters.SET_STATUS:
      return { ...state, status: payload };
    case actionTypes.filters.SET_NETWORK_TYPE:
      return { ...state, networkType: payload };
    case actionTypes.filters.SET_TRAFFIC_TYPE:
      return { ...state, trafficType: payload };
    case actionTypes.filters.SET_REPORTS:
      return { ...state, report: payload };
    case actionTypes.filters.SET_REPORTS_OPEN:
      return { ...state, reportsOpen: payload };
    case actionTypes.filters.SET_SEARCH:
      return { ...state, search: payload };
    default:
      return state;
  }
};
