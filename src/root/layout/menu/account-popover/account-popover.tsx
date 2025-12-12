import { Box, Popover } from '@mui/material';
import { Styles } from 'common/types';
import { ReactElement } from 'react';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth0 } from '@auth0/auth0-react';

const styles: Styles = {
  container: { padding: 2, display: 'flex', flexDirection: 'column' },
  row: { display: 'flex', alignItems: 'center', cursor: 'pointer' },
  icon: { marginRight: 1 },
};

interface Props {
  onClose: () => void;
  anchorElement: HTMLElement | null;
}

export function AccountPopover({ onClose, anchorElement }: Props): ReactElement {
  const { logout } = useAuth0();

  const handleLogout = () => {
    localStorage.removeItem('token');
    logout({ returnTo: window.location.origin });
  };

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
      <Box sx={styles.container}>
        <Box sx={styles.row} onClick={handleLogout}>
          <LogoutIcon sx={styles.icon} fontSize="small" />
          Logout
        </Box>
      </Box>
    </Popover>
  );
}
