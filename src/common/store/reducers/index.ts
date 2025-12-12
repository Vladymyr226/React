import { overviewReducers } from 'modules/overview/store';
import { attributionReducers } from 'modules/attribution/store';
import { publishersSettingsReducers } from 'modules/publishers-settings/store';
import { revenueByPageReducers } from 'modules/revenue-by-page/store';
import { tagsReducers } from 'modules/tags/store';
import { urlsReducers } from 'modules/urls/store';
import { settingsReducers } from 'modules/settings/store';
import { userSettingsReducers } from 'modules/user-settings/store';
import { contentOverviewReducers } from 'modules/content-overview/store';
import { combineReducers } from 'redux';
import { conversionsReducers } from 'modules/conversions/store';
import { asinFinderReducers } from 'modules/asin-finder/store';
import { filtersActionTypes } from '../actions/filters';
import { getFiltersReducer } from './filters';
import presets from './presets';
import rootReducer from './root';

export const getReducers = () =>
  combineReducers({
    root: rootReducer,
    asinFinder: asinFinderReducers,
    overview: overviewReducers,
    revenueByPage: revenueByPageReducers,
    filters: getFiltersReducer(filtersActionTypes),
    settings: settingsReducers,
    publishersSettings: publishersSettingsReducers,
    userSettings: userSettingsReducers,
    tags: tagsReducers,
    urls: urlsReducers,
    attribution: attributionReducers,
    contentOverview: contentOverviewReducers,
    conversions: conversionsReducers,
    presets,
  });

const reducers = getReducers();

export type State = ReturnType<typeof reducers>;
