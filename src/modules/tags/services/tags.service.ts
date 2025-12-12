import { ApiService } from 'common/services';
import { IStatisticsQueryString } from 'common/ui/base-filters/types';
import { parseFilters } from 'common/utils/parse-filters';

class TagsApiService extends ApiService {
  getTags = (filters: IStatisticsQueryString) => {
    return this.get('/api/tags', { params: parseFilters(filters) });
  };
}

export const tagsApi = new TagsApiService(process.env.REACT_APP_API_URL);
