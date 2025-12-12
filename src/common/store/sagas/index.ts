import { SagaIterator } from '@redux-saga/types';
import { asinFinderSaga } from 'modules/asin-finder/store/sagas';
import { attrSaga } from 'modules/attribution/store';
import { contentOverviewSaga } from 'modules/content-overview/store';
import { conversionsSaga } from 'modules/conversions/store/sagas';
import { overviewSaga } from 'modules/overview/store';
import { publishersSettingsSaga } from 'modules/publishers-settings/store';
import { revenueByPageSaga } from 'modules/revenue-by-page/store';
import { settingsSaga } from 'modules/settings/store';
import { tagsSaga } from 'modules/tags/store';
import { urlsSaga } from 'modules/urls/store';
import { userSettingsSaga } from 'modules/user-settings/store';
import { all, fork, takeLatest } from 'redux-saga/effects';
import { presetsActionsTypes } from '../actions/presets';
import { getPresetsSaga } from './root';

function* rootSaga(): SagaIterator {
  yield all([
    takeLatest(presetsActionsTypes.GET_FILTERS_PRESETS, getPresetsSaga),
    fork(overviewSaga),
    fork(revenueByPageSaga),
    fork(publishersSettingsSaga),
    fork(tagsSaga),
    fork(urlsSaga),
    fork(userSettingsSaga),
    fork(settingsSaga),
    fork(attrSaga),
    fork(contentOverviewSaga),
    fork(conversionsSaga),
    fork(asinFinderSaga),
  ]);
}

export default rootSaga;
