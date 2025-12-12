import { ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { Box, TableCell, TableRow, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Styles } from 'common/types';
import { ReactComponent as SuccessUrlIcon } from 'common/svg/success-url.svg';
import { ReactComponent as PendingUrlIcon } from 'common/svg/pending-url.svg';
import { contentOverviewActions } from 'modules/content-overview/store/actions';
import { selectGlobalFilters } from 'common/store/selectors';

const styles: Styles = {
  link: { cursor: 'pointer' },
  success: {
    backgroundColor: '#E7F8EF',
    minWidth: '32px',
    height: '32px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '8px',
    cursor: 'pointer',
    ml: 2,
  },
  pending: {
    backgroundColor: '#FEF9ED',
    minWidth: '32px',
    height: '32px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '8px',
    cursor: 'pointer',
    ml: 2,
  },
  delete: {
    backgroundColor: 'transparent',
    minWidth: '32px',
    height: '32px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '8px',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: '#DDE8ED',
    },
  },
  buttonWrapper: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    minWidth: '20px',
    height: '20px',
  },
  lastScraped: {
    minWidth: '200px',
    fontSize: '14px',
  },
};

interface Props {
  page: ContentOverviewModule.PageEntry;
  handleUpdatePage: (message: string) => void;
}

export function PagesTableRow({ page, handleUpdatePage }: Props): ReactElement {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const filters = useSelector(selectGlobalFilters);

  const isSuccessUrl = Boolean(page.last_scraped_at) && page.last_scraped_result === 'success';

  const handleOpenUrl = () => {
    window.open(page.url);
  };

  const handleOverview = () => {
    navigate(`/content-overview/replace?search=${page.url}`);
  };

  const handleDeleteUrl = () => {
    dispatch(
      contentOverviewActions.deleteUrl({ publisher_id: String(filters?.publisher_id), url_id: String(page.id) }, () =>
        handleUpdatePage('Url was deleted!')
      )
    );
  };

  const handleRescrapeUrl = () => {
    dispatch(
      contentOverviewActions.postUrlsRescrap(filters?.publisher_id, 'urls', String(page.id), () =>
        handleUpdatePage('Url was rescraped!')
      )
    );
  };

  return (
    <TableRow>
      <TableCell sx={styles.link} onClick={handleOpenUrl}>
        {page.url ?? '-'}
      </TableCell>
      <TableCell>{page.title ?? '-'}</TableCell>
      <TableCell>{page.description ?? '-'}</TableCell>
      <TableCell>
        <Typography sx={styles.lastScraped}>
          {page?.last_scraped_at
            ? `${moment(page?.last_scraped_at).format('DD MMM, YY')} at ${moment(page?.last_scraped_at).format(
                'hh:mm'
              )}`
            : ''}
        </Typography>
      </TableCell>
      <TableCell>
        <Box sx={styles.buttonWrapper}>
          <Box sx={styles.delete} onClick={handleRescrapeUrl}>
            <RefreshIcon sx={styles.icon} />
          </Box>
          <Box sx={styles.delete} onClick={handleDeleteUrl}>
            <DeleteIcon sx={styles.icon} />
          </Box>
          {isSuccessUrl ? (
            <Box sx={styles.success} onClick={handleOverview}>
              <SuccessUrlIcon />
            </Box>
          ) : (
            <Box sx={styles.pending} onClick={handleOverview}>
              <PendingUrlIcon />
            </Box>
          )}
        </Box>
      </TableCell>
    </TableRow>
  );
}
