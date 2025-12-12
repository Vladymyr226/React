import { Box } from '@mui/material';
import { paper } from 'common/constants/colors';
import { HEADER_HEIGHT_XL } from 'common/constants/sizes';
import { MouseEvent, ReactElement, useState } from 'react';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Styles } from 'common/types';
import { useAuth0 } from '@auth0/auth0-react';
import { AccountPopover } from './account-popover';

interface StylesProps {
  menuOpen: boolean;
}

const getStyles = ({ menuOpen }: StylesProps): Styles => ({
  headerContainer: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    height: HEADER_HEIGHT_XL,
    backgroundColor: paper,
    padding: '0px 32px',
    justifyContent: 'space-between',
    boxSizing: 'border-box',
  },
  arrow: { color: '#cbd2d4', cursor: 'pointer', transform: menuOpen ? 'rotate(180deg)' : 'rotate(0deg)' },
  avatar: {
    backgroundColor: 'green',
    borderRadius: '50%',
    width: 35,
    height: 35,
    color: paper,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
  },
});

interface Props {
  menuOpen: boolean;
  toggleMenu: () => void;
}

export function Header({ menuOpen, toggleMenu }: Props): ReactElement {
  const { user } = useAuth0();

  const styles = getStyles({ menuOpen });

  const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null);

  const handleAccountPopoverOpen = (e: MouseEvent<HTMLElement>) => {
    setAnchorElement(e.currentTarget);
  };

  const handleAccountPopoverClose = () => {
    setAnchorElement(null);
  };

  return (
    <Box sx={styles.headerContainer}>
      <ArrowForwardIosIcon sx={styles.arrow} fontSize="small" onClick={toggleMenu} />
      <Box onClick={handleAccountPopoverOpen} sx={styles.avatar}>
        {user?.name[0]}
      </Box>
      <AccountPopover onClose={handleAccountPopoverClose} anchorElement={anchorElement} />
    </Box>
  );
}
