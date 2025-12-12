import { Box, CircularProgress, Paper, SxProps, TableContainer, TableContainerProps } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement } from 'react';

interface StylesProps {
  loading: boolean;
}

const getStyles = ({ loading }: StylesProps): Styles => ({
  loadingContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    top: 0,
    left: 0,
    zIndex: 10,
  },
  withBlur: { filter: loading ? 'blur(1px)' : 'none' },
  table: { minHeight: 240, position: 'relative', borderRadius: '20px', boxShadow: 'none' },
});

interface Props extends TableContainerProps {
  loading?: boolean;
}

export function TableContainerWithLoading({ loading = false, sx, children, ...props }: Props): ReactElement {
  const styles = getStyles({ loading });

  return (
    <TableContainer component={Paper} sx={{ ...styles.table, ...sx } as SxProps} {...props}>
      <Box sx={styles.withBlur}>{children}</Box>
      {loading && (
        <Box sx={styles.loadingContainer}>
          <CircularProgress color="primary" />
        </Box>
      )}
    </TableContainer>
  );
}
