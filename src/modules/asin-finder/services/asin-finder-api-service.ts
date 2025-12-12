import { ApiService } from 'common/services';
import { saveAs } from 'file-saver';

class AsinFinderApiService extends ApiService {
  getAsinsList = (payload: { limit: number; offset: number; search: Array<string> }) => {
    return this.get('/api/ext/publisher/articles', {
      params: {
        ...(payload.limit ? { limit: payload.limit } : {}),
        ...(payload.offset ? { offset: payload.offset } : {}),
        ...(payload.search ? { asins: payload.search } : {}),
      },
    });
  };

  downloadAsinsCsv = (payload: string) => {
    return this.get(`/api/publishers/urls/download-csv${payload ? `?search=${payload}` : ''}`, {
      responseType: 'arraybuffer',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      const blob = new Blob([response.data], {
        type: 'application/csv',
      });
      const filename = 'asin.csv';
      saveAs(blob, filename);
    });
  };
}

export const asinFinderApiService = new AsinFinderApiService(process.env.REACT_APP_API_URL);
