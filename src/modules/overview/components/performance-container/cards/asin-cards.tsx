import { Box } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement } from 'react';
import { AsinCard } from './card';

const styles: Styles = {
  cardsContainer: { display: 'flex', flexWrap: 'wrap' },
};

interface AsinCardsProps {
  state: Overview.Performance.PerformanceStore;
}

export function AsinCards({ state }: AsinCardsProps): ReactElement {
  return (
    <Box sx={styles.cardsContainer}>
      {state.topAsins &&
        state.topAsins.map((asin, index) => <AsinCard key={state.topAsins.indexOf(asin)} asin={asin} index={index} />)}
    </Box>
  );
}
