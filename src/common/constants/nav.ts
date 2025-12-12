import { TFunction } from 'i18next';
import HomeIcon from '@mui/icons-material/Home';
import DataSaverOffIcon from '@mui/icons-material/DataSaverOff';
import SettingsIcon from '@mui/icons-material/Settings';
import FindReplaceIcon from '@mui/icons-material/FindReplace';
import ContentPasteSearchIcon from '@mui/icons-material/ContentPasteSearch';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import MouseIcon from '@mui/icons-material/Mouse';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { OverridableComponent } from '@mui/material/OverridableComponent';
import { SvgIconTypeMap } from '@mui/material';
import { userService } from 'common/services/user.service';
import { PERMISSIONS } from './permissions';

export interface NavItem {
  title: string;
  path?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: OverridableComponent<SvgIconTypeMap<any, 'svg'>> & {
    muiName: string;
  };
  nested?: Array<NavItem>;
  isAvailable: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const getNavConfig = (t: TFunction): Array<NavItem> => [
  {
    title: 'Overview',
    path: '/',
    icon: HomeIcon,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_STATISTICS]),
  },
  {
    title: 'Tracking Overview',
    icon: TrendingUpIcon,
    isAvailable: true,
    nested: [
      {
        title: 'Revenue By Page',
        path: '/revenue-by-page',
        icon: DataSaverOffIcon,
        isAvailable: userService.hasAccess([PERMISSIONS.GET_STATISTICS]),
      },
      {
        title: 'Conversions',
        path: '/conversions',
        icon: MouseIcon,
        isAvailable: userService.hasAccess([PERMISSIONS.GET_STATISTICS]),
      },
    ],
  },
  {
    title: 'Content Overview',
    icon: ContentPasteSearchIcon,
    isAvailable: true,
    nested: [
      {
        title: 'Product Placement',
        icon: FindReplaceIcon,
        path: '/content-overview/replace',
        isAvailable: true,
      },
      {
        title: 'URL Management',
        icon: ManageSearchIcon,
        path: '/content-overview/management',
        isAvailable: true,
      },
    ],
  },
  {
    title: 'Publisher Settings',
    icon: SettingsIcon,
    path: 'publisher/settings/',
    isAvailable: userService.hasAccess([PERMISSIONS.GET_PUBLISHER, PERMISSIONS.EDIT_PUBLISHER]),
  },
];
