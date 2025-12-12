import { SxProps } from '@mui/material';
import { Moment } from 'moment';

export type Styles = Record<string, SxProps>;

export type Range = {
  from: Moment;
  to: Moment;
};
