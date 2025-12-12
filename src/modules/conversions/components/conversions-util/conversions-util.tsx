import { Box, Button, MenuItem, TextField, Typography } from '@mui/material';
import { Styles } from 'common/types';
import { theme } from 'common/constants/theme';
import { ReactElement, useEffect } from 'react';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { useDispatch, useSelector } from 'react-redux';
import { conversionsSelectors } from 'modules/conversions/store/selectors';
import { DatePicker } from 'common/ui/date-picker';
import { selectGlobalFilters } from 'common/store/selectors';
import { filtersActions } from 'common/store/actions/filters';
import moment, { Moment } from 'moment';
import { Report, NetworkType, Status, TrafficType } from 'modules/conversions/constants';
import { convActions } from 'modules/conversions/store/actions';
import { downloadFile } from 'modules/conversions/utils';
import { DownloadDialog } from './download-dialog';

const styles: Styles = {
  boxContainer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  button: { marginLeft: 2 },
  select: {
    marginLeft: 2,
    width: 150,
    ':first-child': { marginLeft: 0 },
    ':focus': {
      borderColor: theme.palette.primary.dark,
    },
  },
  disabled: { color: 'gray' },
};

const options = {
  status: [
    { title: 'Ordered', value: Status.Ordered },
    { title: 'Shipped', value: Status.Shipped },
  ],
  networkType: [
    { title: 'Amazon', value: NetworkType.Amazon },
    { title: 'Skimlinks', value: NetworkType.Skimlinks },
    { title: 'Impact', value: NetworkType.Impact },
  ],
  trafficType: [
    { title: 'All', value: TrafficType.All },
    { title: 'Google', value: TrafficType.Google },
    { title: 'Bing', value: TrafficType.Bing },
    { title: 'Facebook', value: TrafficType.Facebook },
    { title: 'Apple News', value: TrafficType['Apple News'] },
  ],
  reports: [
    { title: 'Fee Earnings', value: Report['Fee Earnings'] },
    { title: 'Fee Orders', value: Report['Fee Orders'] },
    { title: 'Fee Tracking', value: Report['Fee Tracking'] },
  ],
};

export function ConversionsUtility(): ReactElement {
  const globalFilters = useSelector(selectGlobalFilters);
  const filters = useSelector(conversionsSelectors.selectFilters);
  const exp = useSelector(conversionsSelectors.selectExport);
  const conversions = useSelector(conversionsSelectors.selectConversions);

  const dispatch = useDispatch();

  useEffect(() => {
    if (exp.data) {
      downloadFile(
        `conversions_${filters.status}_${filters.networkType}_${filters.trafficType}_${moment(
          globalFilters.date_from
        ).format('ll')}_to_${moment(globalFilters.date_to).format('ll')}.csv`,
        exp.data
      );
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exp.data]);

  const handleRangeChange = (from: Moment, to: Moment) => {
    dispatch(filtersActions.changeRange(from, to));
  };

  const handleReportSelect = (value: string) => {
    dispatch(convActions.filtersActions.setReportsOpen(true));
    dispatch(convActions.filtersActions.setReport(value as Report));
  };

  const handleExport = () => {
    const params: Conversions.Conv.ConversionsParams = {
      publisher_id: globalFilters.publisher_id,
      date_from: globalFilters.date_from.toISOString(),
      date_to: globalFilters.date_to.toISOString(),
      type: filters.status,
      network_type: filters.networkType,
      traffic_type: filters.trafficType,
    };
    if (conversions.data.conversions.length > 0) dispatch(convActions.exportActions.getExport(params));
  };

  return (
    <Box sx={styles.boxContainer}>
      <Box>
        <DatePicker from={globalFilters.date_from} to={globalFilters.date_to} onChange={handleRangeChange} />
        <TextField
          select
          color="primary"
          sx={styles.select}
          value={filters.status || ''}
          size="small"
          label="Status"
          onChange={e => {
            dispatch(convActions.filtersActions.setStatus(e.target.value as Status));
          }}
        >
          {options.status.map(option => (
            <MenuItem key={option.value} value={option.value}>
              {option.title}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          color="primary"
          sx={styles.select}
          value={filters.networkType || ''}
          size="small"
          label="Network Type"
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          onChange={e => {
            // dispatch(convActions.filtersActions.setNetworkType(e.target.value as NetworkType));
            // network types temporarily disabled
          }}
        >
          <MenuItem value={NetworkType.Amazon}>Amazon</MenuItem>
          <MenuItem value={NetworkType.Skimlinks}>
            <Typography sx={styles.disabled}>Skimlinks</Typography>
          </MenuItem>
          <MenuItem value={NetworkType.Impact}>
            <Typography sx={styles.disabled}>Impact</Typography>
          </MenuItem>
        </TextField>
        <TextField
          select
          color="primary"
          sx={styles.select}
          value={filters.trafficType || ''}
          size="small"
          label="Traffic Type"
          onChange={e => {
            dispatch(convActions.filtersActions.setTrafficType(e.target.value as TrafficType));
          }}
        >
          {options.trafficType.map(option => (
            <MenuItem key={option.value} value={option.value}>
              {option.title}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          color="primary"
          sx={styles.select}
          value={filters.report || ''}
          size="small"
          label="Downloads"
          onChange={e => {
            dispatch(convActions.filtersActions.setReport(e.target.value as Report));
          }}
        >
          {options.reports.map(option => (
            <MenuItem key={option.value} value={option.value} onClick={() => handleReportSelect(option.value)}>
              {option.title}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <Button variant="contained" onClick={() => handleExport()} sx={styles.button}>
        <FileDownloadIcon />
        <Typography>Export Report</Typography>
      </Button>
      <DownloadDialog />
    </Box>
  );
}
