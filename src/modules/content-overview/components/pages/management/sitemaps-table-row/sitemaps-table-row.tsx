import moment from 'moment';
import { Box, TableCell, TableRow } from '@mui/material';
import { selectGlobalFilters } from 'common/store/selectors';
import { Styles } from 'common/types';
import { TableRowActions } from 'common/ui/table-row-actions';
import { contentOverviewActions } from 'modules/content-overview/store/actions';
import { ReactElement } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';

const getStyles = (): Styles => ({
  successCircle: {
    width: '8px',
    height: '8px',
    backgroundColor: '#62D294',
    borderRadius: '50%',
  },
});

interface Props {
  sitemap: ContentOverviewModule.Sitemap;
  handleUpdateSitemaps: () => void;
}

export function SitemapsTableRow({ sitemap, handleUpdateSitemaps }: Props): ReactElement {
  const styles = getStyles();
  const dispatch = useDispatch();
  const filters = useSelector(selectGlobalFilters);
  const successStatus =
    sitemap.scraping_status === 'done' || (sitemap.last_scraped_at && sitemap.last_scraped_result === 'success');

  const handleSuccessDelete = () => {
    toast.success('Publisher sitemap was deleted');
    handleUpdateSitemaps();
  };

  const handleDeleteRow = () => {
    dispatch(
      contentOverviewActions.deleteSitemap({ publisherId: filters?.publisher_id, id: sitemap?.id }, handleSuccessDelete)
    );
  };
  return (
    <TableRow>
      <TableCell>{sitemap.sitemap_url}</TableCell>
      <TableCell>
        {sitemap?.last_scraped_at
          ? `${moment(sitemap?.last_scraped_at).format('DD MMM, YY')} at ${moment(sitemap?.last_scraped_at).format(
              'hh:mm'
            )}`
          : ''}
      </TableCell>
      <TableCell>
        {successStatus ? (
          <Box sx={styles.successCircle} />
        ) : (
          <Box sx={{ ...styles.successCircle, backgroundColor: '#FFAE3C' }} />
        )}
      </TableCell>
      <TableCell>
        <TableRowActions show={['delete']} onDelete={handleDeleteRow} />
      </TableCell>
    </TableRow>
  );
}
