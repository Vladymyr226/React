import { saveAs } from 'file-saver';
import { ApiService } from 'common/services';
import { IStatisticsQueryString } from 'common/ui/base-filters/types';

class SettingsApiService extends ApiService {
  getPublisherInfo = (id: number) => {
    return this.get(`/api/settings/publishers/${id}`);
  };

  patchPublisherInfo = (payload: PublishersSettingsModule.MainPublisherSettingsForm) => {
    return this.patchFormData(`/api/settings/publishers/${payload.id}`, {
      ...(payload.logo ? { file: payload.logo } : {}),
      ...(payload.logo === null ? { logo: null } : {}),
      ...(payload.isNameChanged ? { name: payload.name } : {}),
      ...(payload.isDomainChanged ? { domain: payload.domain } : {}),
      ...(payload.timezone ? { timezone: payload.timezone } : {}),
      ...(payload.isEmbed ? { embed: payload?.embed } : {}),
      ...(payload.isAttributed ? { ordered_conversions_name: payload?.ordered_conversions_name } : {}),
      ...(payload.isAttributed ? { shipped_conversions_name: payload?.shipped_conversions_name } : {}),
      ...(payload.isAttributed ? { is_amazon_attribution: payload?.is_amazon_attribution } : {}),
      ...(payload.is_tracking_active !== undefined ? { is_tracking_active: payload?.is_tracking_active } : {}),
    });
  };

  getUrls = (filters: IStatisticsQueryString) => {
    return this.get('/api/urls', {
      params: { limit: filters.limit, offset: filters.offset, publisher_ids: [filters.publisher_id] },
    });
  };

  postUrlDailyScraping = (payload: { url_scheduled_scraping: boolean; id: number }) => {
    return this.post(`/api/settings/publishers/${payload.id}/schedule-scraping`, payload);
  };

  getPublisherAffiliate = (id: number) => {
    return this.get(`/api/settings/publishers/${id}/affiliate`);
  };

  patchPublisherAffiliate = (payload: PublishersSettingsModule.AffiliateSettingsForm) => {
    return this.patch(`/api/settings/publishers/${payload.id}/affiliate`, {
      ...(payload.amazon_login ? { amazon_login: payload.amazon_login } : {}),
      ...(payload.amazon_password ? { amazon_password: payload.amazon_password } : {}),
      ...(payload.skimlinks_api_key ? { skimlinks_api_key: payload.skimlinks_api_key } : {}),
      ...(payload.narrative_api_key ? { narrative_api_key: payload.narrative_api_key } : {}),
    });
  };

  getPublisherTeam = (id: number) => {
    return this.get(`/api/settings/publishers/${id}/team`);
  };

  getWordpressPlugin = (id: number) => {
    return this.get(`/api/settings/publishers/${id}/wordpress-plugin`, {
      responseType: 'arraybuffer',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      const blob = new Blob([response.data], {
        type: 'application/octet-stream',
      });
      const filename = 'carrick-plugin.zip';
      saveAs(blob, filename);
    });
  };

  addPublisherTag = (payload: PublishersSettingsModule.Tag) => {
    return this.post('/api/tags', payload);
  };

  deletePublisherTag = (payload: string) => {
    return this.delete(`/api/tags/${payload}`);
  };

  getIntegrationLink = (payload: { publisherId: number; provider: string }) => {
    return this.get(`/api/integrations/publisher/${payload.publisherId}/${payload.provider}/link`);
  };

  getIntegrationsList = (payload: number) => {
    return this.get(`/api/integrations/publisher/${payload}`);
  };

  deleteIntegrationsList = (payload: { publisherId: number; provider: string }) => {
    return this.delete(`/api/integrations/publisher/${payload.publisherId}/${payload.provider}`);
  };

  getRateCards = (payload: RateCardsModule.Params) => {
    return this.get('/api/settings/rate-cards', { params: payload });
  };

  patchRateCards = (payload: RateCardsModule.Patch) => {
    return this.patch('/api/settings/rate-cards', payload);
  };

  postAffiliateReport = (payload: AffiliateReportModule.UploadPost) => {
    const { publisher_id, file } = payload;

    return this.postFormData(`/api/settings/publishers/${publisher_id}/affiliate/reports/upload`, { file });
  };

  getAffiliateReportDownload = (payload: AffiliateReportModule.DownloadPayload) => {
    return this.post(
      `/api/settings/publishers/${payload.publisher_id}/affiliate/reports/download`,
      {},
      { params: { name: payload.file_name } }
    );
  };

  getAffiliateReportHistory = (payload: { publisher_id: number }) => {
    return this.get(`/api/settings/publishers/${payload.publisher_id}/affiliate/reports`, { params: payload });
  };

  sendInvitation = (payload: { email: string; clientId: string }) => {
    return this.post('/api/settings/invitation', {
      email: payload.email,
      client_type: 'publisher',
      client_id: payload.clientId,
    });
  };

  deleteTeamMember = (payload: { publisherId: number; id: string }) => {
    return this.delete(`/api/settings/publishers/${payload.publisherId}/team/${payload.id}`);
  };
}

export const settingsApi = new SettingsApiService(process.env.REACT_APP_API_URL);
