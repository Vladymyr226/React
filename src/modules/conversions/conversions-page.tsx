import { Box } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement, useEffect } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { CardsContainer } from 'modules/stats/components';
import { CardProps } from 'modules/stats/components/card-container/card-container';
import { useDispatch, useSelector } from 'react-redux';
import { selectGlobalFilters } from 'common/store/selectors';
import { selectUserData } from 'modules/user-settings/store/selectors';
import { userSettingsActions } from 'modules/user-settings/store/actions';
import { NoDataScreen } from 'common/ui/no-data-screen';
import { ConversionsTable, ConversionsTitle, ConversionsUtility } from './components';
import { conversionsSelectors } from './store/selectors';
import { currencyFormatter } from './utils/table';
import { convActions } from './store/actions';

const styles: Styles = {
  box: { marginTop: 3 },
};

export function Conversions(): ReactElement {
  const globalFilters = useSelector(selectGlobalFilters);
  const filters = useSelector(conversionsSelectors.selectFilters);
  const table = useSelector(conversionsSelectors.selectTable);
  const conversions = useSelector(conversionsSelectors.selectConversions);
  const user = useSelector(selectUserData);

  const dispatch = useDispatch();

  const generateTotalAll = (conversions: Conversions.Conv.ConversionData[]) => {
    let total = 0;
    conversions.forEach(conversion => {
      total += Number(conversion.ad_fees);
    });

    dispatch(convActions.tableActions.setTotal(total));
  };

  const debouncedFilters = useDebouncedCallback(() => {
    dispatch(
      convActions.conversionsActions.getConversions({
        publisher_id: globalFilters.publisher_id,
        date_from: globalFilters.date_from.toISOString(),
        date_to: globalFilters.date_to.toISOString(),
        type: filters.status,
        network_type: filters.networkType,
        traffic_type: filters.trafficType,
        search: filters.search,
      })
    );
  }, 300);

  useEffect(() => {
    debouncedFilters();
    dispatch(convActions.tableActions.setPage(0));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [globalFilters, filters.status, filters.trafficType, filters.search]);

  useEffect(() => {
    if (conversions.data) generateTotalAll(conversions.data.conversions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversions.data]);

  useEffect(() => {
    const params: Conversions.Reports.ReportsParams = {
      publisher_id: globalFilters.publisher_id,
      date_from: globalFilters.date_from.toLocaleString(),
      date_to: globalFilters.date_to.toLocaleString(),
      type: filters.report,
    };

    dispatch(convActions.reportsActions.getReports(params));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.report]);

  useEffect(() => {
    dispatch(userSettingsActions.getUserSettingsInfo());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cards: CardProps[] = [
    {
      title: 'Total Conversions',
      value: table.rows.length,
      loading: conversions.loading,
    },
    {
      title: 'Total Ad Fees',
      value: currencyFormatter.format(table.total),
      loading: conversions.loading,
    },
  ];

  return (
    <>
      {conversions.data && !conversions.data.is_any_conversion_exist && <NoDataScreen username={user?.name} />}
      <ConversionsTitle />
      <Box sx={styles.box}>
        <ConversionsUtility />
      </Box>
      <Box sx={styles.box}>
        <CardsContainer cards={cards} />
      </Box>
      <Box sx={styles.box}>
        <ConversionsTable />
      </Box>
    </>
  );
}
