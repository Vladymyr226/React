import { ReactElement, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Styles } from 'common/types';
import { Box, Typography } from '@mui/material';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { publishersSettingsActions } from 'modules/settings/store/actions';
import { selectPublisherInfo, selectPublisherInfoLoading } from 'modules/settings/store/selectors';
import { selectGlobalFilters } from 'common/store/selectors';
import { PublisherSettingsList } from './publisher-settings-form';

const getStyles = (): Styles => ({
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    cursor: 'pointer',
  },
  headerArrow: {
    marginRight: '5px',
  },
});

export function PublisherSettings(): ReactElement {
  const dispatch = useDispatch();
  const styles = getStyles();

  const publisher = useSelector(selectPublisherInfo);
  const loading = useSelector(selectPublisherInfoLoading);
  const filters = useSelector(selectGlobalFilters);

  const id = String(filters?.publisher_id);

  useEffect(() => {
    dispatch(publishersSettingsActions.getMainPublisherInfo(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  return (
    <>
      <Box sx={styles.header}>
        <KeyboardArrowLeftIcon sx={styles.headerArrow} />
        <Typography variant="h4">{publisher?.name && !loading ? publisher?.name : 'Publisher'}</Typography>
      </Box>
      <PublisherSettingsList />
    </>
  );
}
