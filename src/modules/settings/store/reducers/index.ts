import { combineReducers } from 'redux';
import mainPublisherSettings from './main-settings';
import tags from './tags';
import urls from './urls';
import affiliate from './affiliate';
import team from './team';
import integrations from './integrations';
import rateCards from './rate-card';
import affiliateReports from './affiliate-reports';
import affiliateReportHistory from './affiliate-report-history';
import affiliateReportDownload from './affiliate-report-download';

export const settingsReducers = combineReducers({
  mainPublisherSettings,
  tagsSettings: tags,
  urlsSettings: urls,
  affiliateSettings: affiliate,
  teamSettings: team,
  integrationsSettings: integrations,
  rateCards,
  affiliateReports,
  affiliateReportHistory,
  affiliateReportDownload,
});
