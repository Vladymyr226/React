import { ReactElement } from 'react';
import { useFormikContext } from 'formik';
import { useSelector } from 'react-redux';
import { Box, Button, TextField, Typography } from '@mui/material';
import { getStyles as getSettingStyles } from 'modules/user-settings/components/user-settings-content/user-settings-content';
import { Field } from 'common/ui/field';
import { Styles } from 'common/types';
import { selectPublisherAffiliateInfo } from 'modules/settings/store/selectors';
import { background } from 'common/constants/colors';
import { ReportUploadContent } from './report-upload-content';

const getStyles = (): Styles => ({
  amazonField: { width: '49%' },
  button: { maxWidth: 100, width: '100%', marginLeft: 1, ':first-child': { marginLeft: 0 }, borderRadius: '10px' },
  buttons: { marginTop: 2, display: 'flex', justifyContent: 'flex-end' },
  uploadContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', height: '55.98px' },
  amazonInput: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    minWidth: '580px',
    boxSizing: 'border-box',
  },
  logContainer: { marginTop: 3, width: '60%', padding: 2, backgroundColor: background, borderRadius: '10px' },
});

export function AffiliateSettingsContent(): ReactElement {
  const styles = getStyles();
  const settingsStyles = getSettingStyles();
  const { submitForm } = useFormikContext<PublishersSettingsModule.AffiliateSettings>();

  const info = useSelector(selectPublisherAffiliateInfo);

  return (
    <>
      <Box sx={settingsStyles.fieldWrapper}>
        <Typography sx={settingsStyles.titleField}>Amazon</Typography>
        <Box sx={styles.amazonInput}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '405px' }}>
            <Field
              component={TextField}
              fullWidth
              name="amazonLogin"
              variant="outlined"
              label="Login"
              InputLabelProps={{ shrink: true }}
              sx={styles.amazonField}
            />
            <Field
              component={TextField}
              fullWidth
              name="amazonPassword"
              variant="outlined"
              label="Password"
              type="password"
              InputLabelProps={{ shrink: true }}
              sx={styles.amazonField}
            />
          </Box>
        </Box>
      </Box>
      <Box sx={settingsStyles.fieldWrapper}>
        <Typography sx={settingsStyles.titleField}>Skimlinks</Typography>
        <Box sx={settingsStyles.inputWrapper}>
          <Field
            component={TextField}
            fullWidth
            variant="outlined"
            label="API Keys"
            InputLabelProps={{ shrink: true }}
            name="skimlinks"
            sx={settingsStyles.field}
            placeholder={info?.skimlinks_api_key?.replace(/\w(?=\w{4})/g, '*')}
          />
        </Box>
      </Box>
      <Box sx={settingsStyles.fieldWrapper}>
        <Typography sx={settingsStyles.titleField}>Narrative</Typography>
        <Box sx={settingsStyles.inputWrapper}>
          <Field
            component={TextField}
            fullWidth
            variant="outlined"
            label="API Keys"
            InputLabelProps={{ shrink: true }}
            name="narrative"
            sx={settingsStyles.field}
            placeholder={info?.narrative_api_key?.replace(/\w(?=\w{4})/g, '*')}
          />
        </Box>
      </Box>
      <ReportUploadContent />
      <Box sx={styles.buttons}>
        <Button color="primary" onClick={submitForm} sx={styles.button} variant="contained">
          Save
        </Button>
      </Box>
    </>
  );
}
