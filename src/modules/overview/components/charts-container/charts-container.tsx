import { Box, Grid, Typography } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement } from 'react';
import { CorrelationChart } from '../correlation-chart';
import { DevicesChart } from '../devices-chart';

const styles: Styles = {
  container: { marginTop: 3 },
  title: { marginBottom: 1, fontWeight: 600 },
};

export function ChartsContainer(): ReactElement {
  return (
    <Box sx={styles.container}>
      <Grid container spacing={4}>
        <Grid item xs={8}>
          <Typography sx={styles.title}>Summary</Typography>
          <CorrelationChart />
        </Grid>
        <Grid item xs={4}>
          <Typography sx={styles.title}>Device Activity Distribution By Clicks</Typography>
          <DevicesChart />
        </Grid>
      </Grid>
    </Box>
  );
}
