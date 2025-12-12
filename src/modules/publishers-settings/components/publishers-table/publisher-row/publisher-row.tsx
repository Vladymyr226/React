import { TableCell, TableRow } from '@mui/material';
import { TableRowActions } from 'common/ui/table-row-actions';
import { ReactElement } from 'react';

interface Props {
  publisher: PublishersSettingsModule.Publisher;
  onEdit: (publisherId: number) => void;
  onDelete: (publisherId: number) => void;
}

export function PublisherRow({ publisher, onEdit, onDelete }: Props): ReactElement {
  const handleEditClick = () => {
    onEdit(publisher.id);
  };

  const handleDeleteClick = () => {
    onDelete(publisher.id);
  };

  return (
    <TableRow>
      <TableCell>{publisher.name}</TableCell>
      <TableCell>{publisher.slug}</TableCell>
      <TableCell>{publisher.hash}</TableCell>
      <TableCell align="center">
        <TableRowActions onEdit={handleEditClick} onDelete={handleDeleteClick} show={['delete', 'edit']} />
      </TableCell>
    </TableRow>
  );
}
