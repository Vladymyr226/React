import { State } from 'common/store/reducers';

export const selectAsinsLoading = (state: State) => state.asinFinder.asins.loading;

export const selectAsinsData = (state: State) => state.asinFinder.asins.data;

export const selectAsinsAmount = (state: State) => state.asinFinder.asins.amount;

export const selectAsinsLimit = (state: State) => state.asinFinder.asins.limit;

export const selectAsinsPage = (state: State) => state.asinFinder.asins.page;

export const selectAsinsVariations = (state: State) => state.asinFinder.asins.variations;
