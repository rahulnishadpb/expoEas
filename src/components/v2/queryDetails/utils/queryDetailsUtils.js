import {getProductGradient} from '../../../../utilities/GradientColors';

export const COMMENT_PREVIEW_LENGTH = 80;
export const EXPAND_ICON = '⌄';
export const COLLAPSE_ICON = '⌃';
export const NO_VALUE = 'N/A';

export const getCategoryTag = (queryDetailsData) => {
  return getProductGradient(
    queryDetailsData?.productName,
    queryDetailsData?.queries?.[0]?.issue,
  );
};

export const getQueryIssue = (queryDetailsData) => {
  return (
    queryDetailsData?.queries?.[0]?.issue ||
    queryDetailsData?.issueName ||
    null
  );
};

export const getPlanName = (queryDetailsData) => {
  return (
    queryDetailsData?.leadDetails?.[0]?.value ||
    queryDetailsData?.productName ||
    queryDetailsData?.planName ||
    null
  );
};

export const getTicketId = (queryDetailsData) => {
  return (
    queryDetailsData?.queries?.[0]?.grid?.[0]?.value ||
    queryDetailsData?.ticketDetailsId ||
    queryDetailsData?.queryId ||
    null
  );
};

export const getQueryStatus = (queryDetailsData, defaultStatus = null) => {
  return (
    queryDetailsData?.queries?.[0]?.grid?.[3]?.value ||
    queryDetailsData?.status ||
    queryDetailsData?.ticketStatus ||
    defaultStatus
  );
};

export const getProviderLogo = (queryDetailsData) => {
  return (
    queryDetailsData?.supplierLogo ||
    queryDetailsData?.providerLogo ||
    null
  );
};

export const processLeadDetails = (leadDetails) => {
  if (!leadDetails) return {};
  return leadDetails.reduce((accum, current) => {
    if (!accum[current.label]) {
      accum[current.label] = current.value;
    }
    return accum;
  }, {});
};

