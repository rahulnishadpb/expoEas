export const POLICY_CONSTANTS = {
  CACHE_MAX_AGE_MINUTES: 5,
  EMPTY_IMAGE_URI: 'https://cdn.policybazaar.ae/pbuae/images/no-policies-mobile-app.png',
  EMPTY_IMAGE_DIMENSIONS: {
    height: 290,
    width: '70%',
  },
};

export const POLICY_STATUS = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export const POLICY_PRODUCT_TYPES = {
  CAR: 1,
  TRAVEL: 2,
  HEALTH: 3,
  INVESTMENT: 4,
  TERM: 5,
  BIKE: 6,
};

export const RENDER_ROW_KEYS = {
  PLAN: 'plan',
  COVER: 'cover',
  PREMIUM: 'premium',
  STATUS: 'status',
};

export const RENDER_ROW_TITLES = {
  [RENDER_ROW_KEYS.PLAN]: 'Plan',
  [RENDER_ROW_KEYS.COVER]: 'Cover',
  [RENDER_ROW_KEYS.PREMIUM]: 'Premium',
  [RENDER_ROW_KEYS.STATUS]: 'Status',
};

export const PRODUCT_TYPE_MAP = {
  [POLICY_PRODUCT_TYPES.CAR]: 'Car',
  [POLICY_PRODUCT_TYPES.TRAVEL]: 'Travel',
  [POLICY_PRODUCT_TYPES.HEALTH]: 'Health',
  [POLICY_PRODUCT_TYPES.INVESTMENT]: 'Investment',
  [POLICY_PRODUCT_TYPES.TERM]: 'Term',
  [POLICY_PRODUCT_TYPES.BIKE]: 'Bike',
};
