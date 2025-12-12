import { MouseEvent, ReactElement, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { Styles } from 'common/types';
import { useDispatch, useSelector } from 'react-redux';
import { useDebouncedCallback } from 'use-debounce';
import { TableContainerWithLoading } from 'common/ui/table-container-with-loading';
import { SearchInput } from 'common/ui/search-input';
import { asinFinderActions } from './store/actions';
import {
  selectAsinsAmount,
  selectAsinsData,
  selectAsinsLimit,
  selectAsinsLoading,
  selectAsinsPage,
  selectAsinsVariations,
} from './store/selectors';
import { PageRow } from './components';

const styles: Styles = {
  head: { display: 'flex', alignItems: 'center', mb: 4 },
  asinSearchWrapper: { display: 'flex', flexDirection: 'column' },
  variationItem: { display: 'flex', justifyContent: 'space-between', mb: 1 },
  variationList: { maxWidth: '135px', fontSize: '11px' },
  variation: { width: '135px' },
  searchHead: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  searchForm: {
    p: '2px 4px',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    maxWidth: '523px',
    marginBottom: '5px',
    margin: '0 0 10px',
  },
  searchIcon: {
    p: '10px',
  },
  searchInput: {
    ml: 1,
    flex: 1,
  },
  table: { marginTop: 4 },
  cellText: { color: '#214254', fontSize: '12px' },
  exportBttn: {
    ml: 1,
  },
};

export function AsinFinder(): ReactElement {
  const dispatch = useDispatch();

  const [searchValue, setSearchValue] = useState<Array<string>>([]);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  const rows = useSelector(selectAsinsData);
  const loading = useSelector(selectAsinsLoading);
  const amount = useSelector(selectAsinsAmount);
  const limitValue = useSelector(selectAsinsLimit);
  const page = useSelector(selectAsinsPage);
  const variations = useSelector(selectAsinsVariations);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handlePageChange = (_e: MouseEvent<HTMLButtonElement>, page: number) => {
    dispatch(asinFinderActions.changePageAsins(page));
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    dispatch(asinFinderActions.changeLimitAsins(parseInt(event.target.value, 10)));
    dispatch(asinFinderActions.changePageAsins(0));
  };

  const handleChangeSearch = (search: string) => {
    const set = new Set(search.split(/(?:,| |, |\n)+/));
    setSearchValue(Array.from(set));
  };

  const handleExportCsv = () => {
    dispatch(asinFinderActions.downloadAsinsCsv(searchValue.toString()));
  };

  const debouncedAsins = useDebouncedCallback(() => {
    dispatch(asinFinderActions.getAsinsList({ limit: limitValue, offset: limitValue * page, search: searchValue }));
  }, 500);

  useEffect(() => {
    setIsInitialized(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isInitialized) return;

    debouncedAsins();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limitValue, page, searchValue]);

  return (
    <>
      <Box sx={styles.head}>
        <KeyboardArrowLeftIcon sx={styles.headerArrow} />
        <Typography variant="h4">ASIN Article Finder</Typography>
      </Box>
      <Box sx={styles.searchHead}>
        <Box sx={styles.asinSearchWrapper}>
          <SearchInput search={searchValue.toString()} handleSearchChange={handleChangeSearch} />
          {Boolean(variations?.length) && (
            <>
              <Box sx={styles.variationItem}>
                <Typography>ASINS</Typography>
              </Box>
              {variations.map(item => (
                <Box sx={styles.variationItem}>
                  <Typography sx={styles.variationList}>{item.asin}</Typography>
                </Box>
              ))}
            </>
          )}
        </Box>
        {Boolean(rows?.length) && (
          <Button color="primary" variant="contained" sx={styles.exportBttn} onClick={handleExportCsv}>
            Export CSV
          </Button>
        )}
      </Box>
      <TableContainerWithLoading sx={styles.table} loading={loading}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={styles.cellText}>Page</TableCell>
              <TableCell sx={styles.cellText}>Last Scraped</TableCell>
              <TableCell sx={styles.cellText}>Products</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows?.map(page => (
              <PageRow row={page} />
            ))}
          </TableBody>
        </Table>
      </TableContainerWithLoading>
      <TablePagination
        component="div"
        count={amount}
        rowsPerPage={limitValue}
        rowsPerPageOptions={[10, 25, 50, 100]}
        page={page}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
}
