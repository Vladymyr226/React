import { MenuItem, TextField } from '@mui/material';
import { Styles } from 'common/types';
import { ChangeEvent, ReactElement } from 'react';
import { Traffic } from '../types';

const trafficSources = [
  {
    title: 'Combined',
    value: Traffic.Combined,
  },
  {
    title: 'Organic',
    value: Traffic.Organic,
  },
  {
    title: 'Paid',
    value: Traffic.Paid,
  },
];

const styles: Styles = {
  select: { marginLeft: 2, width: 150, ':first-child': { marginLeft: 0 } },
};

interface Props {
  trafficSource: Traffic;
  onChange: (trafficSource: Traffic) => void;
}

export function TrafficSource({ trafficSource, onChange }: Props): ReactElement {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value as Traffic);
  };

  return (
    <TextField
      select
      color="primary"
      sx={styles.select}
      onChange={handleChange}
      value={trafficSource}
      size="small"
      label="Traffic type"
    >
      {trafficSources.map(source => (
        <MenuItem key={source.value} value={source.value}>
          {source.title}
        </MenuItem>
      ))}
    </TextField>
  );
}
