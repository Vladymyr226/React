import { MenuItem, TextField } from '@mui/material';
import { Styles } from 'common/types';
import { ChangeEvent, ReactElement } from 'react';
import { Click } from '../types';

const transactionClicks = [
  {
    title: 'All',
    value: Click.All,
  },
  {
    title: 'With clicks',
    value: Click.Yes,
  },
  {
    title: 'Without clicks',
    value: Click.No,
  },
];

const styles: Styles = {
  select: { marginLeft: 2, width: 150, ':first-child': { marginLeft: 0 } },
};

interface Props {
  clicksEnabled: boolean;
  transactionClick: Click;
  onChange: (transactionClick: Click) => void;
}

export function TransactionClick({ clicksEnabled, transactionClick, onChange }: Props): ReactElement {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value as Click);
  };

  return (
    <TextField
      disabled={!clicksEnabled}
      select
      color="primary"
      sx={styles.select}
      onChange={handleChange}
      value={transactionClick}
      size="small"
      label="Clicks"
    >
      {transactionClicks.map(source => (
        <MenuItem key={source.value} value={source.value}>
          {source.title}
        </MenuItem>
      ))}
    </TextField>
  );
}
