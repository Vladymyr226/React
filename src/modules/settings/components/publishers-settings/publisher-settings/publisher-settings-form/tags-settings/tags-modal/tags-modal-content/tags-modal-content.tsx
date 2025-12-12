import { Box, Button, Checkbox, FormControlLabel, TextField } from '@mui/material';
import { Styles } from 'common/types';
import { Field } from 'common/ui/field';
import { SelectField } from 'common/ui/select-field';
import { useFormikContext } from 'formik';
import { ReactElement, useEffect } from 'react';

const styles: Styles = {
  field: { marginTop: 2, ':first-child': { marginTop: 0 } },
  button: { maxWidth: 100, width: '100%', marginLeft: 1, ':first-child': { marginLeft: 0 } },
  buttons: { marginTop: 2, display: 'flex', justifyContent: 'flex-end' },
  checkboxField: { marginLeft: 0, color: '#00000099' },
};

const trafficTypes = [
  { title: 'Organic', value: 'organic' },
  { title: 'Paid', value: 'paid' },
];

interface Props {
  handleModalClose: () => void;
  isModalOpen: boolean;
}

export function TagsModalContent({ handleModalClose, isModalOpen }: Props): ReactElement {
  const { submitForm, resetForm, values, setFieldValue } = useFormikContext<PublishersSettingsModule.TagForm>();

  const handleChangeUsedCheckbox = (value: boolean) => {
    setFieldValue('used', !value);
  };

  useEffect(() => {
    if (isModalOpen) return;
    resetForm();
  }, [isModalOpen, resetForm]);

  return (
    <>
      <Field
        component={TextField}
        name="tag"
        fullWidth
        variant="outlined"
        label="Tag"
        InputLabelProps={{ shrink: true }}
        sx={styles.field}
      />
      <SelectField
        name="trafficType"
        fullWidth
        label="Traffic type"
        InputLabelProps={{ shrink: true }}
        options={trafficTypes}
        sx={styles.field}
      />
      <FormControlLabel
        value="Used"
        sx={styles.checkboxField}
        checked={values.used}
        onChange={() => handleChangeUsedCheckbox(values.used)}
        control={<Checkbox />}
        label="Used"
        labelPlacement="start"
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
