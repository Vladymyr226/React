import { Box, Button, Typography } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement } from 'react';
import { Modal } from '../modal';

const styles: Styles = {
  button: { maxWidth: 100, width: '100%', marginLeft: 1, ':first-child': { marginLeft: 0 } },
  buttons: { marginTop: 2, display: 'flex', justifyContent: 'flex-end' },
};

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteModal({ open, onClose, onConfirm }: Props): ReactElement {
  return (
    <Modal open={open} onClose={onClose} maxWidth="xs" title="Confirm action">
      <Typography>Are you sure you want to delete this entry?</Typography>
      <Box sx={styles.buttons}>
        <Button color="error" sx={styles.button} variant="contained" onClick={onConfirm}>
          Delete
        </Button>
        <Button color="info" variant="outlined" sx={styles.button} onClick={onClose}>
          Cancel
        </Button>
      </Box>
    </Modal>
  );
}
