import { ReactElement, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Styles } from 'common/types';
import { Box, Tab, Tabs } from '@mui/material';
import { PUBLISHER_SETTINGS_NAV } from 'modules/settings/constants';
import { userService } from 'common/services/user.service';
import { ConversionSettings } from './conversion-settings';
import { TeamSettings } from './team-settings';
import { AffiliateSettings } from './affiliate-settings';
import { EmbedSettings } from './embed-settings';
import { UrlsSettings } from './urls-settings';
import { TagsSettings } from './tags-settings';
import { MainSettings } from './main-settings';
import { IntegrationsSettings } from './integrations-settings';

export const getStyles = (): Styles => ({
  content: {
    marginTop: '50px',
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: '10px',
    boxShadow: '0 2px 5px rgb(0 0 0 / 5%)',
    boxSizing: 'border-box',
  },
  steps: {
    padding: '28px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 600,
    width: '100%',
    boxSizing: 'border-box',
    padding: '20px 0 0 0',
    ':first-child': { padding: 0 },
  },
  tabs: {
    borderBottom: '1px solid #C2DEEB40',
  },
  tab: {
    boxSizing: 'border-box',
    padding: '25px 16px',
    ':first-child': { borderRadius: '10px 0 0 0' },
  },
});

export function PublisherSettingsList(): ReactElement {
  const navigate = useNavigate();
  const styles = getStyles();

  const params = useParams<{ nav: PUBLISHER_SETTINGS_NAV; id: string }>();
  const id = params?.id ?? String(userService.user?.publisher_id);

  const handleChangePath = (e: React.SyntheticEvent<Element, Event>, value: PUBLISHER_SETTINGS_NAV) => {
    navigate(`/publisher/${value}`);
  };

  const handleStepRender = () => {
    switch (params.nav) {
      case PUBLISHER_SETTINGS_NAV.settings:
        return <MainSettings />;

      case PUBLISHER_SETTINGS_NAV.tags:
        return <TagsSettings />;

      case PUBLISHER_SETTINGS_NAV.urls:
        return <UrlsSettings />;

      case PUBLISHER_SETTINGS_NAV.embed:
        return <EmbedSettings />;

      case PUBLISHER_SETTINGS_NAV.affiliate:
        return <AffiliateSettings />;

      case PUBLISHER_SETTINGS_NAV.conversion:
        return <ConversionSettings />;

      case PUBLISHER_SETTINGS_NAV.team:
        return <TeamSettings />;

      case PUBLISHER_SETTINGS_NAV.integrations:
        return <IntegrationsSettings />;

      default:
        return <MainSettings />;
    }
  };

  useEffect(() => {
    const foundCurrentStep = Object.values(PUBLISHER_SETTINGS_NAV).includes(params.nav as PUBLISHER_SETTINGS_NAV);

    if (foundCurrentStep) return;

    navigate(`/publisher/${PUBLISHER_SETTINGS_NAV.settings}`);
  }, [id, params.nav, navigate]);

  return (
    <Box sx={styles.content}>
      <Tabs sx={styles.tabs} value={params.nav} onChange={handleChangePath}>
        <Tab sx={styles.tab} label="Settings" value={PUBLISHER_SETTINGS_NAV.settings} />
        <Tab sx={styles.tab} label="Tags" value={PUBLISHER_SETTINGS_NAV.tags} />
        <Tab sx={styles.tab} label="URLs" value={PUBLISHER_SETTINGS_NAV.urls} />
        <Tab sx={styles.tab} label="Embed" value={PUBLISHER_SETTINGS_NAV.embed} />
        <Tab sx={styles.tab} label="Affiliate" value={PUBLISHER_SETTINGS_NAV.affiliate} />
        <Tab sx={styles.tab} label="Conversion" value={PUBLISHER_SETTINGS_NAV.conversion} />
        <Tab sx={styles.tab} label="Team" value={PUBLISHER_SETTINGS_NAV.team} />
        <Tab sx={styles.tab} label="Integrations" value={PUBLISHER_SETTINGS_NAV.integrations} />
      </Tabs>
      <Box sx={styles.steps}>{handleStepRender()}</Box>
    </Box>
  );
}
