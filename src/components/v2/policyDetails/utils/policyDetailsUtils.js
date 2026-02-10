import moment from 'moment';
import {getProductGradient, PRODUCT_GRADIENTS} from '../../../../utilities/GradientColors';

export const getProductType = productId => {
  const typeMap = {
    1: 'Car',
    2: 'Travel',
    3: 'Health',
    4: 'Investment',
    5: 'Term',
    6: 'Bike',
  };
  return typeMap[productId] || 'Other';
};

export const getGradientFromCategory = category => {
  const categoryUpper = category?.toUpperCase();
  return PRODUCT_GRADIENTS[categoryUpper] || PRODUCT_GRADIENTS.DEFAULT;
};

export const getCategoryTag = (categoryLabel, policyDetailsData) => {
  if (categoryLabel && categoryLabel !== 'Other') {
    return getGradientFromCategory(categoryLabel);
  }
  return getProductGradient(
    policyDetailsData?.policyDetails?.productName || categoryLabel,
    policyDetailsData?.policyDetails?.planName || categoryLabel,
  );
};

export const getPolicyNumber = items => {
  return items?.find(
    item =>
      item.label?.toLowerCase().includes('policy') &&
      item.label?.toLowerCase().includes('number'),
  )?.value;
};

export const getPlanName = items => {
  return items?.find(item => item.label?.toLowerCase().includes('plan'))?.value;
};

export const getExpiryMessage = policyEndDate => {
  if (!policyEndDate) {
    return null;
  }

  const daysUntilExpiry = moment(policyEndDate).diff(moment(), 'days');

  if (daysUntilExpiry > 0) {
    return `Your plan is Expiring in ${daysUntilExpiry} days`;
  } else if (daysUntilExpiry === 0) {
    return 'Your plan expires today';
  } else {
    return `Your plan expired ${Math.abs(daysUntilExpiry)} days ago`;
  }
};

export const TRACK_STATUS_ITEMS = [
  {statusName: 'Payment\nConfirmed'},
  {statusName: 'Submitted to\nInsurer'},
  {statusName: 'Policy\nIssued'},
];

/**
 * Determine the number of active steps in track status based on policy data
 * @param {Object} policyDetailsData - The policy details data from API
 * @returns {number} - Number of active steps (0-3)
 */
export const getActiveTrackStatusCount = (policyDetailsData) => {
  if (!policyDetailsData) {
    return 1; // Default to first step only
  }

  const items = policyDetailsData?.policyDetails?.items || [];
  const policyNumber = getPolicyNumber(items);

  // Check if policy is issued (has policy copy/document)
  const hasPolicyCopy =
    policyDetailsData?.policyCopy ||
    policyDetailsData?.policyDetails?.policyCopy ||
    policyDetailsData?.policyDetails?.documentUrl;

  // Step 1: Payment Confirmed - always active
  let activeCount = 1;

  // Step 2: Submitted to Insurer - active if policy number exists
  if (policyNumber) {
    activeCount = 2;
  }

  // Step 3: Policy Issued - active if policy copy/document exists
  if (hasPolicyCopy) {
    activeCount = 3;
  }

  return activeCount;
};

