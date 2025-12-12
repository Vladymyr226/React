import { Box, CircularProgress, Dialog, DialogTitle, List, ListItem, Typography } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { conversionsSelectors } from 'modules/conversions/store/selectors';
import { generateFilename, handleDownload } from 'modules/conversions/utils';
import moment from 'moment';
import { ReactElement } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Styles } from 'common/types';
import { convActions } from 'modules/conversions/store/actions';

const styles: Styles = {
  boxLoading: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px' },
  boxNA: { display: 'flex', justifyContent: 'space-between', borderTop: 'solid lightgray 1px', padding: '10px' },
  list: { margin: '10px', height: '300px', overflowY: 'scroll' },
  listItem: { display: 'flex', justifyContent: 'space-between', borderTop: 'solid lightgray 1px' },
  downloadIcon: { padding: '3px', borderRadius: '2px', cursor: 'pointer', ':hover': { backgroundColor: '#E7F2F7' } },
};

export function DownloadDialog(): ReactElement {
  const filters = useSelector(conversionsSelectors.selectFilters);
  const reports = useSelector(conversionsSelectors.selectReports);

  const dispatch = useDispatch();

  const handleClose = () => {
    dispatch(convActions.filtersActions.setReportsOpen(false));
  };

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>
      {reports.data && (
        <Dialog fullWidth maxWidth="sm" onClose={() => handleClose()} open={filters.reportsOpen}>
          <DialogTitle>Download {filters.report} reports</DialogTitle>
          {(reports.loading && (
            <Box sx={styles.boxLoading}>
              <CircularProgress color="primary" />
            </Box>
          )) || (
            <List sx={styles.list}>
              {reports.data.length === 0 && (
                <Box sx={styles.boxNA}>
                  <Typography>No files available</Typography>
                </Box>
              )}
              {reports.data.map(report => (
                <ListItem key={reports.data.indexOf(report)} sx={styles.listItem}>
                  <Typography>{generateFilename(report)}</Typography>
                  <Typography>{moment(report.uploaded_at).format('D MMM, YY')}</Typography>
                  <FileDownloadIcon sx={styles.downloadIcon} onClick={() => handleDownload(report)} />
                </ListItem>
              ))}
            </List>
          )}
        </Dialog>
      )}
    </>
  );
}
