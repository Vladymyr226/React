import { Box, Typography } from '@mui/material';
import { filtersActions } from 'common/store/actions/filters';
import { selectGlobalFilters } from 'common/store/selectors';
import { Styles } from 'common/types';
import { BaseFilters } from 'common/ui/base-filters';
import { Click, DateByValue, IStatisticsQueryString, Traffic } from 'common/ui/base-filters/types';
import { NoDataScreen } from 'common/ui/no-data-screen';
import { SearchInput } from 'common/ui/search-input';
import { userSettingsActions } from 'modules/user-settings/store/actions';
import { selectUserData } from 'modules/user-settings/store/selectors';
import { Moment } from 'moment';
import { ReactElement, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useDebouncedCallback } from 'use-debounce';
import { CardsContainer, ChartsContainer } from './components';
import { PerformanceContainer } from './components/performance-container';
import { overviewActions } from './store/actions';
import { selectAllStatistics } from './store/selectors';

const styles: Styles = {
  filtersContainer: { marginTop: 3 },
  head: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
};

export function Overview(): ReactElement {
  const dispatch = useDispatch();

  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  const filters = useSelector(selectGlobalFilters);
  const user = useSelector(selectUserData);
  const statistics = useSelector(selectAllStatistics);

  const parsedFilters = useMemo(
    () => ({
      date_from: filters.date_from,
      date_to: filters.date_to,
      publisher_id: filters.publisher_id,
      traffic_type: filters.traffic_type,
      affiliate_network_type: filters.affiliate_network_type,
      search: filters.search,
      date_by: filters.date_by,
      clicks: filters.clicks,
    }),
    [filters]
  );

  const handleRangeChange = (from: Moment, to: Moment) => {
    dispatch(filtersActions.changeRange(from, to));
  };

  const handleTrafficSourceChange = (trafficSource: Traffic) => {
    dispatch(filtersActions.changeTrafficSource(trafficSource));
  };

  const handleAffiliateNetworkTypeChange = (id: number | string) => {
    dispatch(filtersActions.changeAffiliateNetworkType(id));
  };

  const handleSearchChange = (search: string) => {
    dispatch(filtersActions.changeSearch(search));
  };

  const handleDateByChange = (dateBy: DateByValue) => {
    dispatch(filtersActions.changeDateBy(dateBy));
  };

  const hanldeTransactionClickChange = (click: Click) => {
    dispatch(filtersActions.changeClick(click));
  };

  const debouncedStatistics = useDebouncedCallback((filters: IStatisticsQueryString) => {
    dispatch(overviewActions.getAllStatistics(filters));
    dispatch(overviewActions.getCorrelationStatistics(filters));
    dispatch(overviewActions.getDevicesStatistics(filters));
    dispatch(overviewActions.getTopPerformers(filters));
  }, 300);

  useEffect(() => {
    if (!isInitialized) return;

    debouncedStatistics(parsedFilters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, dispatch]);

  useEffect(() => {
    setIsInitialized(true);
    dispatch(userSettingsActions.getUserSettingsInfo());
    dispatch(overviewActions.getAllStatistics(parsedFilters));
    dispatch(overviewActions.getCorrelationStatistics(parsedFilters));
    dispatch(overviewActions.getDevicesStatistics(filters));
    dispatch(overviewActions.getTopPerformers(parsedFilters));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {statistics && !statistics.is_any_statistics_exist && <NoDataScreen username={user?.name} />}
      <Box sx={styles.head}>
        <Typography variant="h4">Overview</Typography>
        <SearchInput search={filters.search} handleSearchChange={handleSearchChange} />
      </Box>
      <Box sx={styles.filtersContainer}>
        <BaseFilters
          date={{ from: filters.date_from, to: filters.date_to }}
          handleRangeChange={handleRangeChange}
          trafficSource={filters.traffic_type}
          handleTrafficSourceChange={handleTrafficSourceChange}
          handleAffiliateNetworkTypeChange={handleAffiliateNetworkTypeChange}
          hanldeTransactionClickChange={hanldeTransactionClickChange}
          transactionClick={filters.clicks}
          clicksEnabled={filters.date_by === DateByValue.Transactional}
          handleDateByChange={handleDateByChange}
          dateBy={filters.date_by}
          affiliateNetworkType={filters.affiliate_network_type}
          show={['date', 'trafficSource', 'affiliateNetwork', 'dateBy', 'transactionClick']}
        />
      </Box>
      <CardsContainer />
      <ChartsContainer />
      <PerformanceContainer />
    </>
  );
}
