import { Box, Card, CardMedia, Link, Tooltip, Typography } from '@mui/material';
import { background } from 'common/constants/colors';
import { Styles } from 'common/types';
import { ReactElement } from 'react';

const styles: Styles = {
  cardContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    margin: 1,
    padding: 1,
    backgroundColor: background,
    borderRadius: '8px',
  },
  rank: { textAlign: 'center' },
  card: { padding: 1 },
  contentContainer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, mt: 1 },
  contentField: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
};

const formatter = Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

interface AsinCardProps {
  asin: Overview.Performance.Performance;
  index: number;
}

export function AsinCard({ asin, index }: AsinCardProps): ReactElement {
  return (
    <Box sx={styles.cardContainer}>
      <Box>
        <Typography sx={styles.rank}>{index + 1}</Typography>
        <Card variant="elevation" sx={styles.card}>
          <CardMedia component="img" image={asin.image} />
        </Card>
      </Box>
      <Box>
        <Box sx={styles.contentContainer}>
          <Tooltip title="View amazon product page" placement="bottom">
            <Link href={asin.click_url} target="_blank" underline="hover">
              {asin.asin}
            </Link>
          </Tooltip>
        </Box>
        <Box sx={styles.contentField}>
          <Typography>Revenue (GMV):</Typography>
          <Typography>{formatter.format(Number(asin.revenue))}</Typography>
        </Box>
        <Box sx={styles.contentField}>
          <Typography>Ad Fees:</Typography>
          <Typography>{formatter.format(Number(asin.ad_fees))}</Typography>
        </Box>
        <Box sx={styles.contentField}>
          <Typography>Items Shipped:</Typography>
          <Typography>{asin.items_shipped}</Typography>
        </Box>
      </Box>
    </Box>
  );
}
