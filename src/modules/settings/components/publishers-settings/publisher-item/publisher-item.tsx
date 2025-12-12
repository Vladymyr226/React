import { ReactElement } from 'react';
import { Box, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { Styles } from 'common/types';
import { useNavigate } from 'react-router-dom';
import { theme } from 'common/constants/theme';

interface StylesProps {
  image: string;
}

const getStyles = ({ image }: StylesProps): Styles => ({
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
  publisherWrapper: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  publisherName: {
    fontWeight: 600,
    fontSize: '16px',
    cursor: 'pointer',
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
  avatar: {
    backgroundImage: `url(${image})`,
    borderRadius: '50%',
    backgroundSize: 'cover',
    width: '36px',
    height: '36px',
    backgroundColor: theme.palette.primary.light,
    marginRight: '10px',
  },
  domainValue: {
    cursor: 'pointer',
  },
});

interface Props {
  publisher: PublishersSettingsModule.Publisher;
}

export function PublisherItem({ publisher }: Props): ReactElement {
  const styles = getStyles({ image: publisher?.logo ?? '' });
  const navigate = useNavigate();

  const handleEditPublisher = () => {
    navigate('/publisher/settings');
  };

  const correctDomainUrl = (): string => {
    if (publisher?.domain.includes('https://')) {
      return publisher?.domain;
    }
    return `https://${publisher?.domain}`;
  };

  const handleOpenDomain = () => {
    window.open(correctDomainUrl(), '_blank');
  };

  return (
    <Box sx={styles.publisher} key={publisher?.id}>
      <Box sx={styles.publisherTitle}>
        <Box sx={styles.publisherWrapper}>
          <Box sx={styles.avatar} />
          <Typography sx={styles.publisherName} onClick={handleEditPublisher}>
            {publisher?.name ?? ''}
          </Typography>
        </Box>
        <Box onClick={handleEditPublisher} sx={styles.publisherEdit}>
          <EditIcon sx={styles.publisherEditIcon} />
        </Box>
      </Box>
      <Box sx={styles.publisherContent}>
        <Box sx={styles.domainWrapper}>
          <Typography sx={styles.domainTitle}>Domain</Typography>
          <Typography sx={styles.domainValue} onClick={handleOpenDomain}>
            {publisher?.domain ?? ''}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
