import { ReactElement } from 'react';
import { useFormikContext } from 'formik';
import toast from 'react-hot-toast';
import { Box, Button, Checkbox, TextField, Typography } from '@mui/material';
import { ReactComponent as CopyIcon } from 'common/svg/copy-icon.svg';
import { Styles } from 'common/types';
import { useDispatch, useSelector } from 'react-redux';
import { publishersSettingsActions } from 'modules/settings/store/actions';
import { selectGlobalFilters } from 'common/store/selectors';
import { getStyles as getSettingStyles } from 'modules/user-settings/components/user-settings-content/user-settings-content';

const getStyles = (): Styles => ({
  title: {
    fontWeight: 600,
    fontSize: '16px',
    lineHeight: '20px',
    marginBottom: '8px',
  },
  description: {
    color: '#214254',
    fontSize: '14px',
    lineHeight: '26px',
    maxWidth: '330px',
    marginBottom: '9px',
  },
  fieldWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  inputWrapper: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: '405px',
    marginRight: '175px',
    boxSizing: 'border-box',
  },
  copyWrapper: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  copyBtn: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    cursor: 'pointer',
    marginTop: '5px',
  },
  copyText: {
    color: '#4288F0',
    marginLeft: '5px',
  },
  button: { width: '100%', marginLeft: 1, ':first-child': { marginLeft: 0 }, borderRadius: '10px', mt: 1 },
  checkboxWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: '20px 0',
    boxSizing: 'border-box',
    borderTop: '1px solid #C2DEEB40',
    borderBottom: '1px solid #C2DEEB40',
    marginTop: 3,
  },
});

export function EmbedSettingsContent(): ReactElement {
  const styles = getStyles();
  const settingsStyles = getSettingStyles();
  const dispatch = useDispatch();
  const { values, setFieldValue, submitForm } = useFormikContext<PublishersSettingsModule.EmbedSettingsForm>();
  const filters = useSelector(selectGlobalFilters);

  const id = String(filters?.publisher_id);

  const handleCopyCode = () => {
    const input = document.getElementById('code');
    input.focus();
    navigator.clipboard.writeText(values.embed);
    toast.success('Code has been copied');
  };

  const handlePluginDownload = () => {
    dispatch(publishersSettingsActions.getWordpressPlugin(id));
  };

  const handleTrackingChange = () => {
    setFieldValue('is_tracking_active', !values.is_tracking_active);
  };

  return (
    <Box>
      <Box sx={styles.fieldWrapper}>
        <Box>
          <Typography sx={styles.title}>Embed this text</Typography>
          <Typography sx={styles.description}>
            Add the script tag to the header of your site manually or download and install the Wordpress Plugin.
          </Typography>
        </Box>
        <Box sx={styles.inputWrapper}>
          <TextField
            id="code"
            value={values?.embed}
            name="embed"
            fullWidth
            variant="outlined"
            label="Code"
            InputLabelProps={{ shrink: true }}
            multiline
            minRows={5}
          />
          <Box sx={styles.copyWrapper}>
            <Box sx={styles.copyBtn} onClick={handleCopyCode}>
              <CopyIcon />
              <Typography sx={styles.copyText}>Copy Code</Typography>
            </Box>
          </Box>
          <Button color="primary" onClick={handlePluginDownload} sx={styles.button} variant="contained">
            Download Wordpress Plugin
          </Button>
        </Box>
      </Box>
      <Box sx={styles.checkboxWrapper}>
        <Typography sx={styles.title}>Enable Tracking</Typography>
        <Box sx={settingsStyles.inputWrapper}>
          <Checkbox checked={values?.is_tracking_active} onChange={handleTrackingChange} />
        </Box>
      </Box>
      <Box sx={settingsStyles.buttons}>
        <Button color="primary" onClick={submitForm} sx={settingsStyles.button} variant="contained">
          Save
        </Button>
      </Box>
    </Box>
  );
}
