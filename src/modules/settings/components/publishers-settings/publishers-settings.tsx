import { ChangeEvent, ReactElement, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, CircularProgress, IconButton, InputBase, Paper, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { Styles } from 'common/types';
import { useDebouncedCallback } from 'use-debounce';
import { publishersSettingsActions } from 'modules/publishers-settings/store/actions';
import { selectPublishers, selectPublishersLoading } from 'modules/publishers-settings/store/selectors';
import { PublisherAction, PublisherModal } from 'modules/publishers-settings/components';
import { PublisherItem } from './publisher-item';

const getStyles = (): Styles => ({
  publishers: {
    width: '100%',
    marginTop: 2,
    display: 'grid',
    gridTemplateColumns: { md: '1fr 1fr 1fr' },
    gap: 2,
  },
  publisher: {
    height: '175px',
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    boxShadow: '0px 5px 20px rgba(21, 30, 34, 0.03)',
  },
  addPublisher: {
    height: '175px',
    opacity: '0.75',
    border: '1px dashed #8D9FAA',
    borderRadius: '20px',
    color: '#739AAC',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  publisherTitle: {
    width: '100%',
    height: '75px',
    borderBottom: '1px solid #E0EFF5',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    boxSizing: 'border-box',
  },
  publisherName: {
    fontWeight: 600,
    fontSize: '16px',
  },
  addPublisherWrapper: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    fontWeight: 600,
  },
  publisherEdit: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '36px',
    width: '100%',
    height: '36px',
    borderRadius: '12px',
    backgroundColor: '#4288F0',
    cursor: 'pointer',
  },
  publisherEditIcon: {
    maxWidth: '15px',
    width: '100%',
    height: '15px',
    path: { fill: '#ffffff' },
  },
  publisherContent: {
    display: 'flex',
    alignItems: 'center',
    height: '100px',
    padding: '0 30px',
    boxSizing: 'border-box',
  },
  domainWrapper: {
    display: 'flex',
    flexDirection: 'column',
  },
  domainTitle: {
    color: '#214254',
    fontSize: '12px',
  },
  searchForm: {
    p: '2px 4px',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },
  searchIcon: {
    p: '10px',
  },
  searchInput: {
    ml: 1,
    flex: 1,
  },
  spinnerWrapper: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '200px',
  },
});

export function PublishersSettings(): ReactElement {
  const dispatch = useDispatch();
  const styles = getStyles();
  const publishers = useSelector(selectPublishers);
  const loading = useSelector(selectPublishersLoading);

  const [searchValue, setSearchValue] = useState<string>('');
  const [createModalOpen, setCreateModalOpen] = useState<boolean>(false);

  const sortByAlphabet = (a: { name: string }, b: { name: string }) => {
    const nameA = a.name.toUpperCase();
    const nameB = b.name.toUpperCase();
    if (nameA < nameB) {
      return -1;
    }
    if (nameA > nameB) {
      return 1;
    }
    return 0;
  };

  const debouncedSearch = useDebouncedCallback((value: string) => {
    dispatch(publishersSettingsActions.getPublishers(value));
  }, 500);

  const handleChangeSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e?.target?.value);
    debouncedSearch(e?.target?.value);
  };

  const handleCreateModalClose = () => {
    setCreateModalOpen(false);
  };

  const handleCreateModalOpen = () => {
    setCreateModalOpen(true);
  };

  useEffect(() => {
    dispatch(publishersSettingsActions.getPublishers());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Paper component="form" sx={styles.searchForm}>
        <InputBase
          sx={styles.searchInput}
          value={searchValue}
          onChange={handleChangeSearch}
          placeholder="Search publisher"
        />
        <IconButton sx={styles.searchIcon} aria-label="search">
          <SearchIcon />
        </IconButton>
      </Paper>
      {loading ? (
        <Box sx={styles.spinnerWrapper}>
          <CircularProgress color="primary" />
        </Box>
      ) : (
        <Box sx={styles.publishers}>
          {publishers
            ?.sort((a, b) => sortByAlphabet(a, b))
            .map(publisher => (
              <PublisherItem publisher={publisher} />
            ))}
          <Box sx={styles.addPublisher} onClick={handleCreateModalOpen}>
            <Box sx={styles.addPublisherWrapper}>
              <AddIcon />
              <Typography>Add New</Typography>
            </Box>
          </Box>
        </Box>
      )}
      <PublisherModal
        open={createModalOpen}
        action={PublisherAction.create}
        publisher={undefined}
        onClose={handleCreateModalClose}
      />
    </>
  );
}
