/**
 * Create API payload from mobile numbers and emails
 * @param {Array} mobileNumbers - Array of mobile number objects
 * @param {Array} emails - Array of email objects
 * @param {Array} deleteByIds - Array of IDs to delete
 * @returns {Object} API payload
 */
export const createContactPayload = (mobileNumbers, emails, deleteByIds = []) => {
  const primaryMobile =
    mobileNumbers.find(m => m.isPrimary)?.value ||
    mobileNumbers[0]?.value ||
    '';
  const primaryEmail =
    emails.find(e => e.isPrimary)?.value || emails[0]?.value || '';

  return {
    primaryMobileNumber: primaryMobile,
    primaryEmail: primaryEmail,
    mobileNumber: mobileNumbers,
    email: emails,
    deleteByIds: deleteByIds,
  };
};

/**
 * Update list by setting primary at given index
 * @param {Array} list - Array of items
 * @param {number} index - Index to set as primary
 * @returns {Array} Updated array with primary item first
 */
export const setPrimaryAtIndex = (list, index) => {
  const updated = list.map((item, i) => ({...item, isPrimary: i === index}));
  const primaryItem = updated[index];
  return [primaryItem, ...updated.slice(0, index), ...updated.slice(index + 1)];
};

/**
 * Delete item at index and handle primary reassignment
 * @param {Array} list - Array of items
 * @param {number} index - Index to delete
 * @returns {Array|null} Updated array or null if deletion not allowed
 */
export const deleteAtIndex = (list, index) => {
  if (list.length <= 1) {
    return null;
  }

  const updatedList = list.filter((_, i) => i !== index);

  // If deleted item was primary, make first one primary
  if (list[index].isPrimary && updatedList.length > 0) {
    updatedList[0].isPrimary = true;
  }

  return updatedList;
};

// Constants
export const MAX_CONTACTS_PER_TYPE = 5;
export const OTP_MODAL_DELAY_MS = 300;

/**
 * Build FlatList data structure for contacts
 * @param {Array} mobileNumbers - Array of mobile number objects
 * @param {Array} emails - Array of email objects
 * @param {Object} Strings - Strings object for labels
 * @returns {Array} FlatList data array
 */
export const buildFlatListData = (mobileNumbers, emails, Strings) => {
  const data = [];
  data.push({
    type: 'section-header',
    title: Strings.MOBILE_NUMBERS,
    id: 'mobile-header',
  });
  mobileNumbers.forEach((mobile, index) => {
    data.push({type: 'mobile', data: mobile, index, id: `mobile-${index}`});
  });
  if (mobileNumbers.length < MAX_CONTACTS_PER_TYPE) {
    data.push({type: 'add-button', action: 'mobile', id: 'add-mobile'});
  }
  data.push({type: 'separator', id: 'separator'});
  data.push({
    type: 'section-header',
    title: Strings.EMAILS,
    id: 'email-header',
  });
  emails.forEach((email, index) => {
    data.push({type: 'email', data: email, index, id: `email-${index}`});
  });
  if (emails.length < MAX_CONTACTS_PER_TYPE) {
    data.push({type: 'add-button', action: 'email', id: 'add-email'});
  }
  return data;
};

