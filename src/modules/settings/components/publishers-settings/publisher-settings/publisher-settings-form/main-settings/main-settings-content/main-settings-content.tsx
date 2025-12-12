import { ChangeEvent, ReactElement, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import moment from 'moment-timezone';
import { useFormikContext } from 'formik';
import { Styles } from 'common/types';
import { Box, Button, OutlinedInput, Typography } from '@mui/material';
import { theme } from 'common/constants/theme';
import { Field } from 'common/ui/field';
import { SelectField } from 'common/ui/select-field';
import { selectPublisherInfo } from 'modules/settings/store/selectors';

interface StylesProps {
  image: string;
}

const getStyles = ({ image }: StylesProps): Styles => ({
  content: {
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: '10px',
    boxShadow: '0 2px 5px rgb(0 0 0 / 5%)',
    padding: '0 28px 28px 28px',
    boxSizing: 'border-box',
  },
  title: {
    fontSize: '16px',
    fontWeight: 600,
    width: '100%',
    boxSizing: 'border-box',
    padding: '20px 0 0 0',
    ':first-child': { padding: 0 },
  },
  fieldWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: '20px 0',
    boxSizing: 'border-box',
    borderBottom: '1px solid #C2DEEB40',
    ':last-child': { borderBottom: 0 },
  },
  titleField: {
    color: '#214254',
    fontSize: '12px',
  },
  button: { maxWidth: 100, width: '100%', marginLeft: 1, ':first-child': { marginLeft: 0 }, borderRadius: '10px' },
  buttons: { marginTop: 2, display: 'flex', justifyContent: 'flex-start' },
  inputWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    minWidth: '405px',
    marginRight: '175px',
    boxSizing: 'border-box',
  },
  avatar: {
    backgroundImage: `url(${image})`,
    borderRadius: '50%',
    backgroundSize: 'cover',
    width: 65,
    height: 65,
    backgroundColor: theme.palette.primary.light,
  },
  field: { marginTop: 0 },
  hiddenInput: { display: 'none' },
});

export function MainSettingsContent(): ReactElement {
  const { submitForm, setFieldValue } = useFormikContext<UserSettingsModule.UserSettingsForm>();
  const inputRef = useRef<HTMLInputElement>(null);

  const [isPreUpload, setIsPreUpload] = useState<boolean>(false);
  const [preUpload, setPreUpload] = useState<string>('');

  const publisher = useSelector(selectPublisherInfo);

  const timezones = useMemo(() => {
    return moment.tz.names().map(tz => ({ title: tz, value: tz }));
  }, []);

  const styles = getStyles({ image: isPreUpload ? preUpload : publisher?.logo });

  const handleAvatarChange = (value: File) => {
    setIsPreUpload(true);
    setFieldValue('logo', value);
  };

  const handleChangeAvatar = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileReader = new FileReader();

    fileReader.onload = () => {
      setPreUpload(fileReader.result as string);
    };

    fileReader.readAsDataURL(file);
    e.target.value = '';
    handleAvatarChange(file);
  };

  const handleDeleteAvatar = () => {
    setPreUpload(null);
    handleAvatarChange(null);
  };

  const handleClickInput = () => {
    if (!inputRef.current) return;
    inputRef.current.click();
  };

  useEffect(() => {
    if (preUpload || preUpload === null) {
      submitForm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preUpload]);

  return (
    <Box>
      <Box sx={styles.fieldWrapper}>
        <Typography sx={styles.titleField}>Logo</Typography>
        <Box sx={styles.inputWrapper}>
          <Box sx={styles.avatar} />
          <Box sx={styles.hiddenInput}>
            <input accept="image/*" type="file" ref={inputRef} onChange={handleChangeAvatar} />
          </Box>
          <Box sx={styles.buttons}>
            <Button color="primary" onClick={handleClickInput} sx={styles.button} variant="contained">
              Change
            </Button>
            <Button variant="outlined" color="error" sx={styles.button} onClick={handleDeleteAvatar}>
              Delete
            </Button>
          </Box>
        </Box>
      </Box>
      <Box sx={styles.fieldWrapper}>
        <Typography sx={styles.titleField}>Name</Typography>
        <Box sx={styles.inputWrapper}>
          <Field component={OutlinedInput} fullWidth name="name" sx={styles.field} />
        </Box>
      </Box>
      <Box sx={styles.fieldWrapper}>
        <Typography sx={styles.titleField}>Domain</Typography>
        <Box sx={styles.inputWrapper}>
          <Field component={OutlinedInput} fullWidth name="domain" sx={styles.field} />
        </Box>
      </Box>
      <Box sx={styles.fieldWrapper}>
        <Typography sx={styles.titleField}>Timezone</Typography>
        <Box sx={styles.inputWrapper}>
          <SelectField
            name="timezone"
            fullWidth
            InputLabelProps={{ shrink: true }}
            options={timezones}
            sx={styles.field}
          />
        </Box>
      </Box>
      <Box sx={styles.buttons}>
        <Button color="primary" onClick={submitForm} sx={styles.button} variant="contained">
          Save
        </Button>
      </Box>
    </Box>
  );
}
