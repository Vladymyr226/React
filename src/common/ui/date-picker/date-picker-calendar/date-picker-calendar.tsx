import { ReactElement } from 'react';
import { DateRangePicker, Range, RangeKeyDict } from 'react-date-range';
import { Popover } from '@mui/material';

import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { primary } from 'common/constants/colors';
import moment from 'moment';

interface Props {
  onClose: () => void;
  anchorElement: HTMLElement | null;
  date: Array<Range>;
  // Problems with onChange props types for this library
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (range: RangeKeyDict) => void;
}

export function DatePickerCalendar({ onChange, onClose, anchorElement, date }: Props): ReactElement {
  return (
    <Popover
      onClose={onClose}
      open={Boolean(anchorElement)}
      anchorEl={anchorElement}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
    >
      <DateRangePicker maxDate={moment().toDate()} color={primary} ranges={date} onChange={onChange} />
    </Popover>
  );
}
