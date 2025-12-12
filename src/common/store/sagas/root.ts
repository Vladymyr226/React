import { presetsApi } from 'common/services/presets-api.service';
import { SagaIterator } from 'redux-saga';
import { all, call, put } from 'redux-saga/effects';
import { presetsActions } from '../actions/presets';

export function* getPresetsSaga(): SagaIterator {
  try {
    const [networksResponse, publishersResponse] = yield all([
      call(presetsApi.getAffiliateNetworks),
      call(presetsApi.getPublishers),
    ]);

    yield put(
      presetsActions.getFiltersPresetsSuccess({
        publishers: publishersResponse?.data?.publishers,
        affiliateNetworks: networksResponse?.data?.affiliate_network_types,
      })
    );
  } catch (err) {
    yield put(presetsActions.getFiltersPresetsError(err as Error));
  }
}
