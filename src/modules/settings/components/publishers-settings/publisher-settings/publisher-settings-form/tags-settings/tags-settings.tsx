import { MouseEvent, ReactElement, useEffect, useMemo, useState } from 'react';
import { Box, Button, Table, TableBody, TableCell, TableHead, TablePagination, TableRow } from '@mui/material';
import { Styles } from 'common/types';
import { TableContainerWithLoading } from 'common/ui/table-container-with-loading';
import { useDispatch, useSelector } from 'react-redux';
import { SearchInput } from 'common/ui/search-input';
import {
  selectCurrentPublisherTagsPage,
  selectPublisherTags,
  selectPublisherTagsAmount,
  selectPublisherTagsLoading,
} from 'modules/settings/store/selectors';
import { publishersSettingsActions } from 'modules/settings/store/actions';
import { IStatisticsQueryString } from 'common/ui/base-filters/types';
import { useDebouncedCallback } from 'use-debounce';
import { selectGlobalFilters } from 'common/store/selectors';
import { TableRowActions } from 'common/ui/table-row-actions';
import { TagsModal } from './tags-modal';

const getStyles = (): Styles => ({
  table: { marginTop: 0 },
  cell: { color: '#21425480', fontSize: '10px' },
  usedCircle: {
    width: '8px',
    height: '8px',
    backgroundColor: '#62D294',
    borderRadius: '50%',
  },
  status: {
    width: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E3EDFD',
    color: '#4288F0',
    fontSize: '12px',
    borderRadius: '20px',
  },
  anotherStatus: {
    width: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E7F8EF',
    color: '#62D294',
    fontSize: '12px',
    borderRadius: '20px',
  },
  btnWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 0 10px 0',
    boxSizing: 'border-box',
  },
  searchForm: {
    p: '2px 4px',
    display: 'flex',
    alignItems: 'center',
    width: '300px',
    marginBottom: '5px',
  },
  searchInput: {
    ml: 1,
    flex: 1,
    width: '100%',
  },
});

export function TagsSettings(): ReactElement {
  const dispatch = useDispatch();

  const styles = getStyles();

  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [isOpenAddTags, setOpenAddTags] = useState<boolean>(false);

  const loading = useSelector(selectPublisherTagsLoading);
  const amount = useSelector(selectPublisherTagsAmount);
  const currentPage = useSelector(selectCurrentPublisherTagsPage);
  const rows = useSelector(selectPublisherTags);
  const filters = useSelector(selectGlobalFilters);

  const [searchValue, setSearchValue] = useState<string>('');

  const id = String(filters?.publisher_id);

  const parsedFiltersForTable: IStatisticsQueryString = useMemo(
    () => ({
      limit: 10,
      offset: currentPage * 10,
      publisher_id: Number(id),
      search: searchValue,
    }),
    [currentPage, id, searchValue]
  );

  const handleOpenAddTagsModal = () => {
    setOpenAddTags(true);
  };
  const handleCloseAddTagsModal = () => {
    setOpenAddTags(false);
  };

  const debouncedTableStatistics = useDebouncedCallback((filters: IStatisticsQueryString) => {
    dispatch(publishersSettingsActions.getPublisherTags(filters));
  }, 300);

  useEffect(() => {
    if (!isInitialized) return;

    debouncedTableStatistics(parsedFiltersForTable);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parsedFiltersForTable]);

  useEffect(() => {
    setIsInitialized(true);

    dispatch(publishersSettingsActions.getPublisherTags(parsedFiltersForTable));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePageChange = (_e: MouseEvent<HTMLButtonElement>, page: number) => {
    dispatch(publishersSettingsActions.changePublisherTagsPage(page));
  };

  const handleRefreshTable = () => {
    dispatch(publishersSettingsActions.getPublisherTags(parsedFiltersForTable));
  };

  const handleDeleteTag = (id: number) => {
    dispatch(publishersSettingsActions.deletePublisherTag(String(id), handleRefreshTable));
  };

  const debouncedSearch = useDebouncedCallback(() => {
    dispatch(publishersSettingsActions.getPublisherTags(parsedFiltersForTable));
  }, 500);

  const handleChangeSearch = (search: string) => {
    dispatch(publishersSettingsActions.changePublisherTagsPage(0));
    setSearchValue(search);
    debouncedSearch();
  };

  return (
    <>
      <Box sx={styles.btnWrapper}>
        <SearchInput search={searchValue} handleSearchChange={handleChangeSearch} primaryBg />
        <Button color="primary" variant="contained" onClick={handleOpenAddTagsModal}>
          Add tag
        </Button>
      </Box>
      <TableContainerWithLoading sx={styles.table} loading={loading}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={styles.cell}>Publisher</TableCell>
              <TableCell sx={styles.cell}>Tag</TableCell>
              <TableCell sx={styles.cell}>Used</TableCell>
              <TableCell sx={styles.cell}>Traffic Type</TableCell>
              <TableCell sx={styles.cell} />
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              ?.filter(row => !row?.deleted_at)
              .map(row => (
                <TableRow>
                  <TableCell>{row?.publisher_name}</TableCell>
                  <TableCell>{row?.tag}</TableCell>
                  <TableCell>{row?.used ? <Box sx={styles.usedCircle} /> : null}</TableCell>
                  <TableCell>
                    {row?.traffic_type ? (
                      <Box sx={styles.anotherStatus}>
                        {row.traffic_type.charAt(0).toUpperCase() + row.traffic_type.slice(1)}
                      </Box>
                    ) : (
                      <Box sx={styles.status}>Organic</Box>
                    )}
                  </TableCell>
                  <TableCell>
                    <TableRowActions show={['delete']} onDelete={() => handleDeleteTag(row.id)} />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainerWithLoading>
      <TablePagination
        component="div"
        count={amount}
        rowsPerPage={10}
        rowsPerPageOptions={[10]}
        page={currentPage}
        onPageChange={handlePageChange}
      />
      <TagsModal open={isOpenAddTags} onClose={handleCloseAddTagsModal} handleRefreshTable={handleRefreshTable} />
    </>
  );
}
