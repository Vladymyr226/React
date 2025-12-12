import { ApiService } from 'common/services';

class StatisticsApiService extends ApiService {
  getPublishers = (payload: { name: string }) => {
    return this.get('/api/publishers', { params: { ...(payload.name ? { name: payload.name } : {}) } });
  };

  createPublisher = (publisher: PublishersSettingsModule.PublisherForm) => {
    return this.post('/api/publishers', publisher);
  };

  editPublisher = (publisher: PublishersSettingsModule.PublisherForm, id: number) => {
    return this.put(`/api/publishers/${id}`, publisher);
  };

  deletePublisher = (id: number) => {
    return this.delete(`/api/publishers/${id}`);
  };
}

export const publishersSettingsApi = new StatisticsApiService(process.env.REACT_APP_API_URL);
