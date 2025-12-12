import { ReactElement, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Tab, Tabs, Typography } from '@mui/material';
import { Tags } from 'modules/tags';
import { Styles } from 'common/types';
import { PublishersSettings } from './components';
import { SETTINGS_NAV } from './constants';

const styles: Styles = {
  title: { marginBottom: 3 },
  tabs: { marginBottom: 3 },
};

export function Settings(): ReactElement {
  const navigate = useNavigate();

  const { nav } = useParams<{ nav: SETTINGS_NAV }>();

  const handleChangePath = (e: React.SyntheticEvent<Element, Event>, value: SETTINGS_NAV) => {
    navigate(`/settings/${value}`);
  };

  const handleStepRender = () => {
    switch (nav) {
      case SETTINGS_NAV.publishers:
        return <PublishersSettings />;

      case SETTINGS_NAV.tags:
        return <Tags />;

      default:
        return <PublishersSettings />;
    }
  };

  useEffect(() => {
    const foundCurrentStep = Object.values(SETTINGS_NAV).includes(nav as SETTINGS_NAV);

    if (foundCurrentStep) return;

    navigate(`/settings/${SETTINGS_NAV.publishers}`);
  }, [nav, navigate]);

  return (
    <>
      <Typography sx={styles.title} variant="h4">
        Settings
      </Typography>
      <Tabs sx={styles.tabs} value={nav} onChange={handleChangePath}>
        <Tab label="Publishers Settings" value={SETTINGS_NAV.publishers} />
        <Tab label="Tags" value={SETTINGS_NAV.tags} />
      </Tabs>
      {handleStepRender()}
    </>
  );
}
