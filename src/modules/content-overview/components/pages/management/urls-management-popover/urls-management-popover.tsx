import { Box, Popover } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement } from 'react';
import { theme } from 'common/constants/theme';
import { useDispatch, useSelector } from 'react-redux';
import { contentOverviewActions } from 'modules/content-overview/store/actions';
import { selectManagementFilters } from 'modules/content-overview/store/selectors';

interface StylesProps {
  width: number;
}

const getStyles = ({ width }: StylesProps): Styles => ({
  row: {
    backgroundColor: theme.palette.background.paper,
    borderBottom: '1px solid #e5e5e5',
    height: 48,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    padding: '0 16px',
    ':hover': {
      backgroundColor: '#f5f5f5',
    },
  },
  popover: { width },
});

interface Props {
  anchorElement: HTMLElement | null;
  onClose: () => void;
  width: number;
  handleUpdatePage: (message: string) => void;
}

export function UrlManagementPopover({ anchorElement, onClose, width, handleUpdatePage }: Props): ReactElement {
  const dispatch = useDispatch();

  const managementFilters = useSelector(selectManagementFilters);

  const styles = getStyles({ width });

  const handleBatchDelete = () => {
    dispatch(
      contentOverviewActions.deleteFilteredUrls(
        { publisher_id: String(managementFilters?.publisher_id), search: managementFilters?.search },
        () => handleUpdatePage('Urls was deleted')
      )
    );
    onClose();
  };

  return (
    <Popover
      open={Boolean(anchorElement)}
      anchorEl={anchorElement}
      PaperProps={{ sx: styles.popover }}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      onClose={onClose}
    >
      <Box sx={styles.row} onClick={handleBatchDelete}>
        Batch Delete Searched
      </Box>
    </Popover>
  );
}
