import { SagaIterator } from '@redux-saga/types';
import { Action } from 'common/interfaces/root';
import { publishersSettingsApi } from 'modules/publishers-settings/services/publishers-settings.service';
import { all, call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import { publishersSettingsActions, publishersSettingsActionTypes as T } from '../actions';

function* getPublishersSaga({ payload }: Action): SagaIterator {
  try {
    const { data } = yield call(publishersSettingsApi.getPublishers, payload);

    yield put(publishersSettingsActions.getPublishersSuccess(data.publishers));
  } catch (err) {
    yield put(publishersSettingsActions.getPublishersError(err as Error));
  }
}

function* createPublisherSaga({ payload }: Action): SagaIterator {
  try {
    yield call(publishersSettingsApi.createPublisher, payload);
    yield put(publishersSettingsActions.getPublishers());
    yield put(publishersSettingsActions.createPublisherSuccess());
  } catch (err) {
    yield put(publishersSettingsActions.createPublisherError(err as Error));
  }
}

function* editPublisherSaga({ payload }: Action): SagaIterator {
  try {
    yield call(publishersSettingsApi.editPublisher, payload.publisher, payload.id);
    yield put(publishersSettingsActions.getPublishers());
    yield put(publishersSettingsActions.editPublisherSuccess());
  } catch (err) {
    yield put(publishersSettingsActions.editPublisherError(err as Error));
  }
}

function* deletePublisherSaga({ payload }: Action): SagaIterator {
  try {
    yield call(publishersSettingsApi.deletePublisher, payload);
    yield put(publishersSettingsActions.getPublishers());
    yield put(publishersSettingsActions.deletePublisherSuccess());
  } catch (err) {
    yield put(publishersSettingsActions.deletePublisherError(err as Error));
  }
}

export function* publishersSettingsSaga(): SagaIterator {
  yield all([
    takeLatest(T.GET_PUBLISHERS, getPublishersSaga),
    takeEvery(T.CREATE_PUBLISHER, createPublisherSaga),
    takeEvery(T.EDIT_PUBLISHER, editPublisherSaga),
    takeEvery(T.DELETE_PUBLISHER, deletePublisherSaga),
  ]);
}
