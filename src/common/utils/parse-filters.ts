import { DateByValue, IStatisticsQueryString, Traffic } from 'common/ui/base-filters/types';
import moment from 'moment-timezone';

export const parseFilters = (filters: IStatisticsQueryString) => {
  const dateFrom = moment(filters.date_from).tz('EST', true);
  const dateTo = moment(filters.date_to).tz('EST', true);

  return {
    publisher_id: filters.publisher_id,
    limit: filters.limit,
    offset: filters.offset,
    date_by: filters.date_by,
    ...(filters.date_by === DateByValue.Transactional ? { clicks: filters.clicks } : {}),
    ...(filters.search ? { search: filters.search } : {}),
    ...(filters.sort ? { sort: `${filters.sort.field}:${filters.sort.direction}` } : {}),
    ...(filters.traffic_type === Traffic.Combined ? {} : { traffic_type: filters.traffic_type }),
    ...(Number(filters.used) === -1 ? {} : { used: filters.used }),
    ...(Number(filters.affiliate_network_type) === -1
      ? {}
      : { affiliate_network_type: filters.affiliate_network_type }),
    ...(filters.date_from ? { date_from: dateFrom.toISOString() } : {}),
    ...(filters.date_to
      ? { date_to: dateFrom.isSame(dateTo) ? dateTo.endOf('day').toISOString() : dateTo.toISOString() }
      : {}),
  };
};
