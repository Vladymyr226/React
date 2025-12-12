import { ApiService } from 'common/services';

class PresetsApiService extends ApiService {
  getPublishers = () => {
    return this.get('/api/presets/filters/publishers');
  };

  getAffiliateNetworks = () => {
    return this.get('/api/presets/filters/affiliate-networks');
  };
}

export const presetsApi = new PresetsApiService(process.env.REACT_APP_API_URL);
