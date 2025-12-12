import { SagaIterator } from '@redux-saga/types';
import { Action } from 'common/interfaces/root';
import { asinFinderApiService } from 'modules/asin-finder/services/asin-finder-api-service';
import { all, call, put, takeEvery } from 'redux-saga/effects';
import { asinFinderActions, asinFinderActionTypes } from '../actions';

function* getAsinsList({ payload }: Action): SagaIterator {
  try {
    const { data } = yield call(asinFinderApiService.getAsinsList, payload);
    const newVariations = [];
    // eslint-disable-next-line no-restricted-syntax
    for (const value of payload.search) {
      newVariations.push({
        asin: value,
        variations: null,
      });
    }
    yield put(asinFinderActions.getAsinsListSuccess(data.urls, data.totalCount, newVariations));
  } catch (err) {
    yield put(asinFinderActions.getAsinsListError(err as Error));
  }
}

function* downloadAsinsCsv({ payload }: Action): SagaIterator {
  try {
    yield call(asinFinderApiService.downloadAsinsCsv, payload);
  } catch (err) {
    //
  }
}

export function* asinFinderSaga(): SagaIterator {
  yield all([
    takeEvery(asinFinderActionTypes.GET_ASINS_LIST, getAsinsList),
    takeEvery(asinFinderActionTypes.DOWNLOAD_ASINS_CSV, downloadAsinsCsv),
  ]);
}
