import { Box, Button, TextField } from '@mui/material';
import { Styles } from 'common/types';
import { Field } from 'common/ui/field';
import { useFormikContext } from 'formik';
import { ReactElement, useEffect } from 'react';

const styles: Styles = {
  field: { marginTop: 2, ':first-child': { marginTop: 0 } },
  button: { maxWidth: 100, width: '100%', marginLeft: 1, ':first-child': { marginLeft: 0 } },
  buttons: { marginTop: 2, display: 'flex', justifyContent: 'flex-end' },
  checkboxField: { marginLeft: 0, color: '#00000099' },
};

interface Props {
  handleModalClose: () => void;
  isModalOpen: boolean;
}

export function PublisherFormContent({ handleModalClose, isModalOpen }: Props): ReactElement {
  const { submitForm, resetForm } = useFormikContext<PublishersSettingsModule.PublisherForm>();

  useEffect(() => {
    if (isModalOpen) return;
    resetForm();
  }, [isModalOpen, resetForm]);

  return (
    <>
      <Field
        component={TextField}
        name="name"
        fullWidth
        variant="outlined"
        label="Name"
        InputLabelProps={{ shrink: true }}
        sx={styles.field}
      />
      <Field
        component={TextField}
        name="domain"
        fullWidth
        variant="outlined"
        label="Domain"
        InputLabelProps={{ shrink: true }}
        sx={styles.field}
      />
      <Box sx={styles.buttons}>
        <Button color="secondary" onClick={submitForm} sx={styles.button} variant="contained">
          Save
        </Button>
        <Button variant="outlined" sx={styles.button} onClick={handleModalClose}>
          Cancel
        </Button>
      </Box>
    </>
  );
}
