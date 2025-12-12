import { Box } from '@mui/material';
import { ReactElement } from 'react';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { Styles } from 'common/types';
import { theme } from 'common/constants/theme';

const styles: Styles = {
  container: {
    maxWidth: 215,
    width: '100%',
    backgroundColor: '#FEF9ED',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    padding: theme.spacing(1.5, 2),
    boxSizing: 'border-box',
    color: '#FFAE3C',
  },
  icon: { color: '#FFAE3C' },
};

export function ComingSoon(): ReactElement {
  return (
    <Box sx={styles.container}>
      Coming Soon <AccessTimeIcon sx={styles.icon} />
    </Box>
  );
}
