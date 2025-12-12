// eslint-disable-next-line import/named
import { asinFinderActionTypes as T } from './action-types';

const getAsinsList = (payload?: { limit?: number; offset?: number; search?: Array<string> }) => ({
  type: T.GET_ASINS_LIST,
  payload,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const getAsinsListSuccess = (
  data: Array<ContentOverviewModule.Product>,
  total: number,
  variations: Array<{ asin: string; variations: string }>
) => ({
  type: T.GET_ASINS_LIST_SUCCESS,
  payload: { data, total, variations },
});

const getAsinsListError = (error: Error) => ({
  type: T.GET_ASINS_LIST_ERROR,
  payload: error,
});

const changePageAsins = (payload: number) => ({
  type: T.CHANGE_PAGE_ASINS_LIST,
  payload,
});

const changeAmountAsins = (payload: number) => ({
  type: T.CHANGE_AMOUNT_ASINS_LIST,
  payload,
});

const changeLimitAsins = (payload: number) => ({
  type: T.CHANGE_LIMIT_ASINS_LIST,
  payload,
});

const downloadAsinsCsv = (payload: string) => ({
  type: T.DOWNLOAD_ASINS_CSV,
  payload,
});

export const asinFinderActions = {
  getAsinsList,
  getAsinsListSuccess,
  getAsinsListError,
  changePageAsins,
  changeAmountAsins,
  changeLimitAsins,
  downloadAsinsCsv,
};
