import { Box, Popover, TextField } from '@mui/material';
import { selectFiltersPresets } from 'common/store/selectors';
import { Styles } from 'common/types';
import { ChangeEvent, ReactElement, useState } from 'react';
import { useSelector } from 'react-redux';
import { PublisherRow } from './publisher-row';

const styles: Styles = {
  container: { padding: 2, width: 280, maxWidth: 270, overflowY: 'scroll', scrollbarWidth: 'none' },
  publishers: { display: 'flex', flexDirection: 'column', marginTop: 2 },
};

interface Props {
  onClose: () => void;
  anchorElement: HTMLElement | null;
  selectedPublisher: number | null | string;
  handlePublisherChange: (publisher: number | null | string) => void;
}

export function PublisherPickerPopover({
  onClose,
  anchorElement,
  selectedPublisher,
  handlePublisherChange,
}: Props): ReactElement {
  const filtersPresets = useSelector(selectFiltersPresets);

  const [search, setSearch] = useState<string>('');

  const handleClose = () => {
    onClose();
    setSearch('');
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  return (
    <Popover
      anchorEl={anchorElement}
      open={Boolean(anchorElement)}
      onClose={handleClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
    >
      <Box sx={styles.container}>
        <TextField size="small" variant="outlined" onChange={handleSearch} value={search} fullWidth />
        <Box sx={styles.publishers}>
          {(filtersPresets?.publishers || [])
            .filter(publisher => publisher.name.toLowerCase().includes(search.toLowerCase()))
            .map(publisher => (
              <PublisherRow
                key={publisher.id}
                handlePublisherChange={handlePublisherChange}
                active={String(selectedPublisher) === String(publisher.id)}
                title={publisher.name}
                value={publisher.id}
                handlePopoverClose={onClose}
              />
            ))}
        </Box>
      </Box>
    </Popover>
  );
}
