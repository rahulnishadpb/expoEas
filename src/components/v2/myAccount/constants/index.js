import Icons from '../../../../utilities/IconsV2';
import RouteKeys from '../../../../utilities/keys/RouteKeys';
import Strings from '../../../../utilities/Strings';

// Item types for FlatList
export const ITEM_TYPES = {
  HEADER: 'header',
  USER_DETAILS: 'userDetails',
  MENU: 'menu',
  LOGOUT: 'logout',
  FOOTER: 'footer',
};

// Menu routes configuration
export const MENU_ROUTES = [
  {
    id: 'recent_search',
    icon: Icons.IC_SEARCH_COLOR,
    label: Strings.RECENT_SEARCH_TEXT,
    description: Strings.RECENT_SEARCH_LINE_TEXT,
    path: RouteKeys.RECENT_SEARCH,
  },
  {
    id: 'payments',
    icon: Icons.IC_ACCOUNT_MONEY,
    label: Strings.PAYMENTS,
    description: Strings.SEE_ALL_YOUR,
    path: RouteKeys.PAYMENT_HISTORY,
  },
  {
    id: 'advisor',
    icon: Icons.IC_ADVISOR,
    label: Strings.ADVISOR_TEXT,
    description: Strings.FIND_ADVISOR,
    path: RouteKeys.ADVISOR_PAGE,
  },
  {
    id: 'rewards',
    icon: Icons.IC_REWARD,
    label: Strings.REWARDS,
    description: Strings.FIND_REWARDS,
    path: RouteKeys.REWARDS,
  },
  {
    id: 'claims',
    icon: Icons.IC_Claim,
    label: Strings.CLAIMS,
    description: Strings.SEE_CLAIM,
    path: RouteKeys.CLAIMS,
  },
];

