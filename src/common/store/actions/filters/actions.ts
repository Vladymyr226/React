import { Click, DateByValue, Traffic } from 'common/ui/base-filters/types';
import { UsedValue } from 'common/ui/base-filters/used-picker';
import { Moment } from 'moment';
import { filtersActionTypes } from './action-types';

export const getFiltersActions = (actionType: Record<string, string>) => ({
  changeRange: (from: Moment, to: Moment) => ({
    type: actionType.CHANGE_RANGE,
    payload: { from, to },
  }),
  changePublisher: (publisherIds: number | null | string) => ({
    type: actionType.CHANGE_PUBLISHER,
    payload: publisherIds,
  }),
  changeSearch: (search: string) => ({
    type: actionType.CHANGE_SEARCH,
    payload: search,
  }),
  changeTrafficSource: (trafficSource: Traffic) => ({
    type: actionType.CHANGE_IS_PAID,
    payload: trafficSource,
  }),
  changeUsed: (used: UsedValue) => ({
    type: actionType.CHANGE_USED,
    payload: used,
  }),
  changeAffiliateNetworkType: (id: number | string) => ({
    type: actionType.CHANGE_AFFILIATE_NETWORK_TYPE,
    payload: id,
  }),
  changeDateBy: (dateBy: DateByValue) => ({
    type: actionType.CHANGE_DATE_BY,
    payload: dateBy,
  }),
  changeClick: (click: Click) => ({
    type: actionType.CHANGE_TRANSACTION_CLICK,
    payload: click,
  }),
});

export const filtersActions = getFiltersActions(filtersActionTypes);
