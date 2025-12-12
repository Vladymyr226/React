import { State } from 'common/store/reducers';

export const selectPublishers = (state: State) => state.publishersSettings.publishers.data;

export const selectPublishersLoading = (state: State) => state.publishersSettings.publishers.loading;
