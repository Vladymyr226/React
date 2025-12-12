import { ReactElement, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { Box, CircularProgress } from '@mui/material';
import { Styles } from 'common/types';
import { publishersSettingsActions } from 'modules/settings/store/actions';
import { selectPublisherAffiliateInfo, selectPublisherAffiliateLoading } from 'modules/settings/store/selectors';
import { selectGlobalFilters } from 'common/store/selectors';
import { AffiliateSettingsContent } from './affiliate-settings-content';

const getStyles = (): Styles => ({
  spinnerWrapper: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '200px',
  },
});

export function AffiliateSettings(): ReactElement {
  const dispatch = useDispatch();
  const styles = getStyles();

  const info = useSelector(selectPublisherAffiliateInfo);
  const loading = useSelector(selectPublisherAffiliateLoading);
  const filters = useSelector(selectGlobalFilters);

  const id = String(filters?.publisher_id);

  const getInitialValues = (): PublishersSettingsModule.AffiliateSettings => ({
    amazonLogin: info?.amazon_login ?? '',
    amazonPassword: '',
    skimlinks: '',
    narrative: '',
  });

  const handleRefreshInfo = () => {
    dispatch(publishersSettingsActions.getPublisherAffiliate(id));
  };

  const handleSubmit = (values: PublishersSettingsModule.AffiliateSettings) => {
    dispatch(
      publishersSettingsActions.patchPublisherAffiliate(
        {
          id,
          amazon_login: values.amazonLogin,
          amazon_password: values.amazonPassword,
          skimlinks_api_key: values.skimlinks,
          narrative_api_key: values.narrative,
        },
        handleRefreshInfo
      )
    );
  };

  useEffect(() => {
    dispatch(publishersSettingsActions.getPublisherAffiliate(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  return loading ? (
    <Box sx={styles.spinnerWrapper}>
      <CircularProgress color="primary" />
    </Box>
  ) : (
    <Formik initialValues={getInitialValues()} onSubmit={handleSubmit}>
      <AffiliateSettingsContent />
    </Formik>
  );
}
