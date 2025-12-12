import { Box, CircularProgress, SvgIconTypeMap, Typography } from '@mui/material';
import { OverridableComponent } from '@mui/material/OverridableComponent';
import { paper, text } from 'common/constants/colors';
import { theme } from 'common/constants/theme';
import { Styles } from 'common/types';
import { ReactElement } from 'react';

const styles: Styles = {
  card: {
    width: '100%',
    height: 150,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: '0 2px 5px rgb(0 0 0 / 5%)',
    borderRadius: '20px',
    backgroundColor: paper,
    padding: 3,
    boxSizing: 'border-box',
  },
  cardTitle: { fontSize: 14, fontWeight: 400, marginTop: 3 },
  cardValue: { color: text, fontSize: 24, fontWeight: 400 },
  progress: { marginTop: 1 },
  iconWrapper: {
    minWidth: 36,
    minHeight: 36,
    borderRadius: '50%',
    backgroundColor: theme.palette.primary.light,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
};

interface Props {
  title: string;
  value: string | number;
  loading: boolean;
  // eslint-disable-next-line @typescript-eslint/ban-types
  icon: OverridableComponent<SvgIconTypeMap<{}, 'svg'>>;
}

export function CardContainer({ title, value, loading, icon }: Props): ReactElement {
  const Icon = icon;

  return (
    <Box sx={styles.card}>
      <Box sx={styles.iconWrapper}>
        <Icon fontSize="small" />
      </Box>
      <Typography sx={styles.cardTitle}>{title}</Typography>
      {loading ? (
        <CircularProgress size={30} color="primary" sx={styles.progress} />
      ) : (
        <Typography sx={styles.cardValue}>{value}</Typography>
      )}
    </Box>
  );
}
