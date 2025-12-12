import { ReactElement } from 'react';
import { Grid, Typography } from '@mui/material';
import { Styles } from 'common/types';
import { useSelector } from 'react-redux';
import { selectTopPerformers } from 'modules/overview/store/selectors';
import { AsinTable, CategoryTable } from './tables';

const styles: Styles = {
  title: { marginBottom: 1, marginTop: 3, fontWeight: 600 },
};

export function PerformanceContainer(): ReactElement {
  const state: Overview.Performance.PerformanceStore = useSelector(selectTopPerformers);

  return (
    <Grid container spacing={4}>
      <Grid item xs={6}>
        <Typography sx={styles.title}>Top Performing ASINs</Typography>
        <AsinTable asins={state.topAsins} />
      </Grid>
      <Grid item xs={6}>
        <Typography sx={styles.title}>Top Performing Categories</Typography>
        <CategoryTable categories={state.topCategories} />
      </Grid>
    </Grid>
  );
}
