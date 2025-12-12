import { userService } from 'common/services/user.service';
import { Overview } from 'modules/overview';
import { PublishersSettings } from 'modules/publishers-settings';
import { PublisherSettings } from 'modules/settings/components/publishers-settings/publisher-settings';
import { UserSettings } from 'modules/user-settings';
import { RevenueByPage } from 'modules/revenue-by-page';
import { Management, ReplaceProducts } from 'modules/content-overview';
import { Tags } from 'modules/tags';
import { Urls } from 'modules/urls';
import { AsinFinder } from 'modules/asin-finder/asin-finder';
import { Attribution } from 'modules/attribution';
import { FunctionComponent } from 'react';
import { Stats } from 'modules/stats';
import { Jobs } from 'modules/jobs';
import { Conversions } from 'modules/conversions';
import { SearchSuggestions } from 'modules/search-suggestion';
import { PERMISSIONS } from './permissions';

interface Route {
  path: string;
  component: FunctionComponent;
  isAvailable: boolean;
}

export const getRoutes = (): Array<Route> => [
  {
    path: '/',
    component: Overview,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_STATISTICS]),
  },
  {
    path: '/revenue-by-page',
    component: RevenueByPage,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_STATISTICS]),
  },
  {
    path: '/content-overview/replace',
    component: ReplaceProducts,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_CONTENT_OVERVIEW]),
  },
  {
    path: '/content-overview/management',
    component: Management,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_CONTENT_OVERVIEW]),
  },
  {
    path: '/content-overview/management/:nav',
    component: Management,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_CONTENT_OVERVIEW]),
  },
  {
    path: '/settings/publishers',
    component: PublishersSettings,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_PUBLISHERS]),
  },
  {
    path: '/publisher/:nav',
    component: PublisherSettings,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_PUBLISHER]),
  },
  {
    path: '/settings/tags',
    component: Tags,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_TAGS]),
  },
  {
    path: '/settings/urls',
    component: Urls,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_TAGS]),
  },
  {
    path: '/settings/user',
    component: UserSettings,
    isAvailable: userService.hasAccess([PERMISSIONS.GET_USER_SETTINGS]),
  },
  {
    path: '/attribution',
    component: Attribution,
    isAvailable: true,
  },
  {
    path: '/stats',
    component: Stats,
    isAvailable: true,
  },
  {
    path: '/jobs/:nav',
    component: Jobs,
    isAvailable: true,
  },
  {
    path: '/conversions',
    component: Conversions,
    isAvailable: true,
  },
  {
    path: '/tools/asin-finder',
    component: AsinFinder,
    isAvailable: true,
  },
  {
    path: '/tools/asin-suggestion',
    component: SearchSuggestions,
    isAvailable: true,
  },
];
