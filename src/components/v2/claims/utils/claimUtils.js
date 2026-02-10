import {CLAIM_STATUS, GRID_FIELDS, CLAIM_FIELDS, PLACEHOLDER_VALUES} from '../constants';

/**
 * Checks if a value is available and meaningful (not empty, null, undefined, or placeholder)
 * @param {*} value - Value to check
 * @returns {boolean} True if value is available and meaningful
 */
export const isValueAvailable = value => {
  if (value === null || value === undefined) {
    return false;
  }

  const stringValue = String(value).trim().toLowerCase();
  
  // Check for empty string
  if (stringValue === '') {
    return false;
  }

  // Check for placeholder values
  if (PLACEHOLDER_VALUES.includes(stringValue)) {
    return false;
  }

  return true;
};

/**
 * Transforms raw claim data from API to component-friendly format
 * @param {Array} response - Raw API response array
 * @returns {Array} Transformed claim data
 */
export const transformClaimsData = response => {
  if (!Array.isArray(response)) {
    return [];
  }

  return response.map(item => {
    const plan = item[CLAIM_FIELDS.PLAN_NAME];
    const cover = item[CLAIM_FIELDS.COVER];
    const vehicleValue = item[CLAIM_FIELDS.GRID]?.find(
      eachGrid => eachGrid.label === GRID_FIELDS.VEHICLE,
    )?.value;
    const id = item[CLAIM_FIELDS.PB_MATRIX_LEAD_ID];
    const insurerLogo = item[CLAIM_FIELDS.PROVIDER_LOGO];

    return {
      ...item,
      id: id != null ? String(id) : '',
      insurerLogo: insurerLogo != null ? String(insurerLogo) : '',
      plan: isValueAvailable(plan) ? String(plan) : '',
      vehicle: isValueAvailable(vehicleValue) ? String(vehicleValue) : '',
      cover: isValueAvailable(cover) ? String(cover) : '',
    };
  });
};

/**
 * Checks if a claim item is disabled based on its status
 * @param {Object} item - Claim item object
 * @returns {boolean} True if claim is disabled
 */
export const isClaimDisabled = item => {
  const isCloseQuery = item?.[CLAIM_FIELDS.CLOSEQUERY] === CLAIM_STATUS.CLOSEQUERY;
  const ticketDetails = item?.[CLAIM_FIELDS.TICKET_DETAILS] || [];
  const firstTicket = ticketDetails[0] || {};
  const status = firstTicket?.[CLAIM_FIELDS.STATUS] || {};
  const isProcessedStatus =
    status[CLAIM_FIELDS.STATUS_ID] === CLAIM_STATUS.PROCESSED_STATUS_ID;

  return isCloseQuery || isProcessedStatus;
};

