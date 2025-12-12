import { Button, Typography } from '@mui/material';
import { Styles } from 'common/types';
import AddIcon from '@mui/icons-material/Add';
import { ReactElement, useEffect, useState } from 'react';
import { theme } from 'common/constants/theme';
import { useDispatch, useSelector } from 'react-redux';
import { PublisherAction, PublisherModal, PublishersTable } from './components';
import { publishersSettingsActions } from './store/actions';
import { selectPublishers } from './store/selectors';

const styles: Styles = {
  addButton: { marginTop: 1, color: theme.palette.primary.dark, borderColor: theme.palette.primary.dark },
};

export function PublishersSettings(): ReactElement {
  const dispatch = useDispatch();

  const publishers = useSelector(selectPublishers);

  const [targetPublisher, setTargetPublisher] = useState<PublishersSettingsModule.Publisher | null>(null);
  const [editModalOpen, setEditModalOpen] = useState<boolean>(false);
  const [publisherAction, setPublisherAction] = useState<PublisherAction | null>(null);

  const handleEditModalClose = () => {
    setEditModalOpen(false);
  };

  const handleEditClick = (publisherId: number) => {
    const foundPublisher = publishers.find(publisher => publisher.id === publisherId);
    if (!foundPublisher) return;
    setTargetPublisher(foundPublisher);
    setPublisherAction(PublisherAction.edit);
    setEditModalOpen(true);
  };

  const handleCreateClick = () => {
    setPublisherAction(PublisherAction.create);
    setEditModalOpen(true);
  };

  useEffect(() => {
    dispatch(publishersSettingsActions.getPublishers());
  }, [dispatch]);

  return (
    <>
      <Typography variant="h4">Publishers</Typography>
      <Button sx={styles.addButton} variant="outlined" onClick={handleCreateClick}>
        <AddIcon fontSize="small" />
        Add publisher
      </Button>
      <PublishersTable handleEditClick={handleEditClick} />
      <PublisherModal
        open={editModalOpen}
        action={publisherAction}
        publisher={publisherAction === PublisherAction.edit ? targetPublisher : undefined}
        onClose={handleEditModalClose}
      />
    </>
  );
}
