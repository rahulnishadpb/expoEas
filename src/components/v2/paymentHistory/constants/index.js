// Re-export common constants from utilities
import {COUNTRY_PRODUCT_IDS, JourneyTitle} from '../../../../utilities/Constants';

// Helper to get short product name (without "Insurance")
const getShortName = (productId) => {
  const name = JourneyTitle[productId] || '';
  return name.replace(' Insurance', '').replace(' Insurence', '');
};

// Payment History Tab Configuration - using common product IDs
export const PAYMENT_TABS = [
  {label: 'All', id: 0},
  {label: getShortName(COUNTRY_PRODUCT_IDS.PRODUCT_ID_3), id: COUNTRY_PRODUCT_IDS.PRODUCT_ID_3}, // Health
  {label: getShortName(COUNTRY_PRODUCT_IDS.PRODUCT_ID_1), id: COUNTRY_PRODUCT_IDS.PRODUCT_ID_1}, // Car
  {label: getShortName(COUNTRY_PRODUCT_IDS.PRODUCT_ID_2), id: COUNTRY_PRODUCT_IDS.PRODUCT_ID_2}, // Travel
  {label: getShortName(COUNTRY_PRODUCT_IDS.PRODUCT_ID_5), id: COUNTRY_PRODUCT_IDS.PRODUCT_ID_5}, // Term
  {label: getShortName(COUNTRY_PRODUCT_IDS.PRODUCT_ID_6), id: COUNTRY_PRODUCT_IDS.PRODUCT_ID_6}, // Bike
  {label: getShortName(COUNTRY_PRODUCT_IDS.PRODUCT_ID_30), id: COUNTRY_PRODUCT_IDS.PRODUCT_ID_30}, // Motor Warranty
  {label: getShortName(COUNTRY_PRODUCT_IDS.PRODUCT_ID_4), id: COUNTRY_PRODUCT_IDS.PRODUCT_ID_4}, // Investment
];

// Helper function to get product name by ID using common constants
export const getProductNameById = (productId) => {
  if (productId === 0) {
    return 'All';
  }
  return JourneyTitle[productId] || 'Unknown';
};

// Re-export for convenience
export {COUNTRY_PRODUCT_IDS, JourneyTitle};
