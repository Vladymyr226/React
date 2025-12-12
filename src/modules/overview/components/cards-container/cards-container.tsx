import { Box, Grid } from '@mui/material';
import { Styles } from 'common/types';
import { selectAllStatistics, selectAllStatisticsLoading } from 'modules/overview/store/selectors';
import { ReactElement } from 'react';
import { useSelector } from 'react-redux';
import HighlightAltIcon from '@mui/icons-material/HighlightAlt';
// import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import PercentIcon from '@mui/icons-material/Percent';
import AdUnitsIcon from '@mui/icons-material/AdUnits';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { CardContainer } from '../card-container';

const styles: Styles = {
  container: { marginTop: 3 },
};

export function CardsContainer(): ReactElement {
  const loading = useSelector(selectAllStatisticsLoading);
  const statistics = useSelector(selectAllStatistics);

  const money = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const number = new Intl.NumberFormat();

  return (
    <Box sx={styles.container}>
      <Grid container spacing={4}>
        <Grid item xs={3}>
          <CardContainer
            icon={HighlightAltIcon}
            title="Clicks"
            value={number.format(statistics?.clicks ?? 0)}
            loading={loading}
          />
        </Grid>
        {/* <Grid item xs={3}>
          <CardContainer
            icon={BookmarkBorderIcon}
            title="Orders"
            value={number.format(statistics?.orders ?? 0)}
            loading={loading}
          />
        </Grid> */}
        <Grid item xs={3}>
          <CardContainer
            title="Conversion, %"
            value={`${(statistics?.conversion ?? 0).toFixed(2) ?? 0}%`}
            loading={loading}
            icon={PercentIcon}
          />
        </Grid>
        <Grid item xs={3}>
          <CardContainer
            icon={AdUnitsIcon}
            title="Ad Fees"
            value={money.format(statistics?.ad_fees ?? 0)}
            loading={loading}
          />
        </Grid>
        <Grid item xs={3}>
          <CardContainer
            icon={ShoppingCartIcon}
            title="GMV"
            value={money.format(statistics?.total_revenue)}
            loading={loading}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
