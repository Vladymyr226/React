import { Box, Typography } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement } from 'react';
import { SearchInput } from 'common/ui/search-input';
import { convActions } from 'modules/conversions/store/actions';
import { useDispatch, useSelector } from 'react-redux';
import { conversionsSelectors } from 'modules/conversions/store/selectors';

const styles: Styles = {
  boxContainer: { display: 'flex', justifyContent: 'space-between' },
};

export function ConversionsTitle(): ReactElement {
  const dispatch = useDispatch();
  const filters = useSelector(conversionsSelectors.selectFilters);

  const handleChange = (search: string) => {
    dispatch(convActions.filtersActions.setSearch(search));
  };

  return (
    <Box sx={styles.boxContainer}>
      <Typography variant="h4">Conversions</Typography>
      <SearchInput search={filters.search} handleSearchChange={handleChange} />
    </Box>
  );
}
