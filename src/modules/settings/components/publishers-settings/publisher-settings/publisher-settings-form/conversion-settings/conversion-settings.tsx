import { ReactElement } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { Box, CircularProgress } from '@mui/material';
import { Styles } from 'common/types';
import { selectPublisherInfo, selectPublisherInfoLoading } from 'modules/settings/store/selectors';
import { publishersSettingsActions } from 'modules/settings/store/actions';
import { selectGlobalFilters } from 'common/store/selectors';
import { ConversionSettingsContent } from './conversion-settings-content';
import { RateCardSettings } from './rate-card-settings';

interface ConversionSettingsFields {
  orderedСonversions: string;
  shippedСonversions: string;
  amazonAttribution: boolean;
}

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

export function ConversionSettings(): ReactElement {
  const dispatch = useDispatch();
  const styles = getStyles();

  const publisher = useSelector(selectPublisherInfo);
  const loading = useSelector(selectPublisherInfoLoading);
  const filters = useSelector(selectGlobalFilters);

  const id = String(filters?.publisher_id);

  const getInitialValues = (): ConversionSettingsFields => ({
    orderedСonversions: publisher?.ordered_conversions_name ?? '',
    shippedСonversions: publisher?.shipped_conversions_name ?? '',
    amazonAttribution: publisher?.is_amazon_attribution ?? false,
  });

  const handleRefreshInfo = () => {
    dispatch(publishersSettingsActions.getMainPublisherInfo(id));
  };

  const handleSubmit = (values: ConversionSettingsFields) => {
    dispatch(
      publishersSettingsActions.patchMainPublisherInfo(
        {
          ordered_conversions_name: values?.orderedСonversions,
          shipped_conversions_name: values?.shippedСonversions,
          is_amazon_attribution: values?.amazonAttribution,
          isAttributed: true,
          id,
        },
        handleRefreshInfo
      )
    );
  };

  return loading ? (
    <Box sx={styles.spinnerWrapper}>
      <CircularProgress color="primary" />
    </Box>
  ) : (
    <>
      <Formik initialValues={getInitialValues()} onSubmit={handleSubmit}>
        <ConversionSettingsContent />
      </Formik>
      <RateCardSettings />
    </>
  );
}
