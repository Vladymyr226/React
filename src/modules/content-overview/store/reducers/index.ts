import { getDataListReducer } from 'common/store/reducers/data-list';
import { getFiltersReducer } from 'common/store/reducers/filters';
import { combineReducers } from 'redux';
import {
  crawlingActionTypes,
  managementFiltersActionTypes,
  pagesActionTypes,
  productReplacementsActionTypes,
  replacementRecomendationsActionTypes,
  replacementsFiltersActionTypes,
  sitemapsActionsTypes,
} from '../actions';
import crawlingStatus from './crawling-status';
import reportReducer from './report';
import statsReducer from './stats';
import recommendationsReducer from './recommendations';

export const contentOverviewReducers = combineReducers({
  pages: getDataListReducer<ContentOverviewModule.PageEntry>(pagesActionTypes),
  replacements: getDataListReducer<ContentOverviewModule.PageWithProducts>(productReplacementsActionTypes),
  sitemaps: getDataListReducer<ContentOverviewModule.Sitemap>(sitemapsActionsTypes),
  replacementsFilters: getFiltersReducer(replacementsFiltersActionTypes),
  managementFilters: getFiltersReducer(managementFiltersActionTypes),
  replacementRecomendations: getDataListReducer<ContentOverviewModule.Product>(replacementRecomendationsActionTypes),
  crawling: getDataListReducer<ContentOverviewModule.CrawledUrl>(crawlingActionTypes),
  report: reportReducer,
  stats: statsReducer,
  recommendations: recommendationsReducer,
  crawlingStatus,
});
