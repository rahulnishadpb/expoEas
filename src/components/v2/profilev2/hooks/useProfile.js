import {useState, useCallback, useEffect} from 'react';
import {enquiry} from '../../quetionContainer/api/quetionApiCall';
import {profileApiConfig} from '../ProfileJson';
import StorageUtils from '../../../../utilities/StorageUtils';

const STORAGE_KEY = 'user_profile';
const DELETED_IDS_KEY = 'user_profile_deleted_ids';

const useProfile = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [profileData, setProfileData] = useState(null);

  // Get deleted IDs from storage to filter out stale data
  const getDeletedIds = useCallback(() => {
    return StorageUtils.getDataFromStorage(DELETED_IDS_KEY) || [];
  }, []);

  // Save deleted IDs to storage
  const saveDeletedIds = useCallback((ids) => {
    StorageUtils.saveDataToStorage(DELETED_IDS_KEY, ids);
  }, []);

  // Clear deleted IDs (call after confirmed sync with server)
  const clearDeletedIds = useCallback(() => {
    StorageUtils.saveDataToStorage(DELETED_IDS_KEY, []);
  }, []);

  // Filter out deleted items from contact arrays
  const filterDeletedItems = useCallback((data, deletedIds) => {
    if (!deletedIds || deletedIds.length === 0) return data;

    return {
      ...data,
      mobileNumbers: (data.mobileNumbers || []).filter(
        item => !item.id || !deletedIds.includes(item.id)
      ),
      emails: (data.emails || []).filter(
        item => !item.id || !deletedIds.includes(item.id)
      ),
    };
  }, []);

  // Fetch profile data
  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Get any pending deleted IDs that might not be synced with server yet
      const deletedIds = getDeletedIds();

      // Try to get cached data first
      const cachedData = StorageUtils.getDataFromStorage(STORAGE_KEY);
      if (cachedData) {
        // Filter out deleted items from cached data
        const filteredCachedData = filterDeletedItems(cachedData, deletedIds);
        setProfileData(filteredCachedData);
      }

      // Fetch fresh data from API
      const {method, url} = profileApiConfig.getProfile;
      const response = await enquiry(method, url, null, true);
      if (response) {
        // Transform response to flat values
        let transformedData = transformProfileResponse(response);

        // Filter out deleted items from API response (server might return stale data)
        transformedData = filterDeletedItems(transformedData, deletedIds);

        setProfileData(transformedData);
        StorageUtils.saveDataToStorage(STORAGE_KEY, transformedData);
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
      const errorMessage = typeof err === 'string' ? err : (err?.message || 'Failed to load profile');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [getDeletedIds, filterDeletedItems]);

  // Update profile data
  // localContactData: optional object with {mobileNumbers, emails, deletedIds} to use instead of API response
  // This is needed because the API may return stale data that includes deleted items
  const updateProfile = useCallback(async (data, selectedTab, localContactData = null) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const {method, url} = profileApiConfig.updateProfile;
      const payload = {
        ...data,
        createdBy: 'My_Account',
      };

      // If there are deleted IDs, persist them to storage
      // This ensures they're filtered out even if fetchProfile is called later
      if (data.deleteByIds && data.deleteByIds.length > 0) {
        const existingDeletedIds = getDeletedIds();
        const allDeletedIds = [...new Set([...existingDeletedIds, ...data.deleteByIds])];
        saveDeletedIds(allDeletedIds);
      }

      const response = await enquiry(method, url, payload, true);
      if (response) {
        let transformedData = transformProfileResponse(response);

        // If local contact data is provided, use it instead of API response
        // This prevents deleted items from reappearing due to stale API response
        if (localContactData) {
          transformedData = {
            ...transformedData,
            mobileNumbers: localContactData.mobileNumbers,
            emails: localContactData.emails,
            // Update primary values based on local data
            primaryMobileNumber:
              localContactData.mobileNumbers.find(m => m.isPrimary)?.value ||
              localContactData.mobileNumbers[0]?.value ||
              '',
            primaryEmail:
              localContactData.emails.find(e => e.isPrimary)?.value ||
              localContactData.emails[0]?.value ||
              '',
          };
        }

        setProfileData(transformedData);
        StorageUtils.saveDataToStorage(STORAGE_KEY, transformedData);
        setSuccess(`${selectedTab?.label || 'Profile'} updated successfully`);
        setTimeout(() => {
          setSuccess(null);
        }, 3000);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error updating profile:', err);
      const errorMessage = typeof err === 'string' ? err : (err?.message || 'Failed to update profile');
      setError(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  }, [getDeletedIds, saveDeletedIds]);

  // Clear messages
  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  return {
    loading,
    error,
    success,
    profileData,
    fetchProfile,
    updateProfile,
    clearMessages,
    clearDeletedIds,
  };
};

// Helper to normalize phone numbers for comparison
// Extracts last 9 digits for UAE numbers to handle variations in country code format
const normalizePhoneNumber = phone => {
  if (!phone) {
    return '';
  }
  // Remove all non-digit characters
  const digitsOnly = phone.toString().replace(/\D/g, '');
  // Return last 9 digits (UAE mobile numbers are 9 digits after country code)
  return digitsOnly.slice(-9);
};

// Transform API response to flat object for form
const transformProfileResponse = response => {
  const data = response?.data || response;
  const result = {};

  // Helper to extract value from API field (handles objects, nested objects, and JSON strings)
  const extractValue = field => {
    // Handle null/undefined
    if (field === null || field === undefined) {
      return field;
    }

    // Handle JSON stringified objects like '{"value":""}'
    if (typeof field === 'string' && field.startsWith('{') && field.includes('"value"')) {
      try {
        const parsed = JSON.parse(field);
        if (parsed && typeof parsed === 'object' && 'value' in parsed) {
          return extractValue(parsed.value);
        }
      } catch (e) {
        // Not valid JSON, return as is
        return field;
      }
    }

    // Handle actual objects with 'value' property
    if (field && typeof field === 'object' && 'value' in field) {
      return extractValue(field.value);
    }

    return field;
  };

  // Map API fields to form fields
  // Personal Details
  result.name = extractValue(data?.name) || '';
  result.gender = extractValue(data?.gender) || '';
  result.dateOfBirth = extractValue(data?.dateOfBirth) || '';
  result.nationality = extractValue(data?.nationality)
    ? {id: extractValue(data?.nationality), name: ''}
    : {};
  result.maritalStatus = extractValue(data?.maritalStatus)
    ? {id: extractValue(data?.maritalStatus), name: ''}
    : {};
  result.income = extractValue(data?.income)
    ? {id: extractValue(data?.income), name: ''}
    : {};
  result.smoker = extractValue(data?.smoker)
    ? {id: extractValue(data?.smoker), name: ''}
    : {};
  result.city = extractValue(data?.city)
    ? {id: extractValue(data?.city), name: ''}
    : {};

  // Email - check primaryEmail first, then email array or object
  result.primaryEmail = extractValue(data?.primaryEmail);
  result.primaryMobileNumber = extractValue(data?.primaryMobileNumber) || '';

  // Build emails array - prioritize primaryEmail from API (with deduplication)
  result.emails = [];
  const addedEmails = new Set();

  // Always add primaryEmail as the first/primary entry if it exists
  if (result.primaryEmail) {
    const normalizedPrimary = result.primaryEmail.toLowerCase().trim();
    result.emails.push({ value: result.primaryEmail, isPrimary: true });
    addedEmails.add(normalizedPrimary);
  }

  // Add any additional emails from email array (excluding duplicates)
  if (data?.email?.length) {
    data.email.forEach((email) => {
      const emailValue = extractValue(email.value) || extractValue(email);
      if (emailValue) {
        const normalizedValue = emailValue.toLowerCase().trim();
        // Only add if not already added (prevents duplicates)
        if (!addedEmails.has(normalizedValue)) {
          result.emails.push({
            id: email.id,
            value: emailValue,
            isPrimary: false,
          });
          addedEmails.add(normalizedValue);
        }
      }
    });
  }

  // Build mobileNumbers array - prioritize primaryMobileNumber from API (with deduplication)
  result.mobileNumbers = [];
  const addedMobileNumbers = new Set();

  // Always add primaryMobileNumber as the first/primary entry if it exists
  if (result.primaryMobileNumber) {
    const normalizedPrimary = normalizePhoneNumber(result.primaryMobileNumber);
    result.mobileNumbers.push({ value: result.primaryMobileNumber, isPrimary: true });
    addedMobileNumbers.add(normalizedPrimary);
  }

  // Add any additional numbers from mobileNumber array (excluding duplicates)
  if (data?.mobileNumber?.length) {
    data.mobileNumber.forEach((mobNumber) => {
      const mobileValue = extractValue(mobNumber.value) || extractValue(mobNumber);
      if (mobileValue) {
        const normalizedValue = normalizePhoneNumber(mobileValue);
        // Check if this number is a duplicate (exact match or one ends with the other)
        const isDuplicate = Array.from(addedMobileNumbers).some(existing => {
          return existing === normalizedValue ||
                 existing.endsWith(normalizedValue) ||
                 normalizedValue.endsWith(existing);
        });
        // Only add if not already added (prevents duplicates)
        if (!isDuplicate) {
          result.mobileNumbers.push({
            id: mobNumber.id,
            value: mobileValue,
            isPrimary: false,
          });
          addedMobileNumbers.add(normalizedValue);
        }
      }
    });
  }

  // Contact Details - check primaryMobileNumber first, then deactivated_mobile
  result.deactivatedMobile =  extractValue(data?.deactivated_mobile) || {};

  result.contactEmail = result.primaryEmail;
  result.address = extractValue(data?.address) || '';

  // Helper to convert API value to boolean
  // API returns '1'/'0' or true/false, defaults to defaultValue if undefined
  const toBool = (value, defaultValue = false) => {
    const extracted = extractValue(value);
    if (extracted === undefined || extracted === null) {
      return defaultValue;
    }
    if (extracted === '1' || extracted === 1 || extracted === true) {
      return true;
    }
    if (extracted === '0' || extracted === 0 || extracted === false) {
      return false;
    }
    return defaultValue;
  };

  // Contact Settings - Sales
  result.salesCallsEnabled = toBool(data?.SalesCallIsActivated, true);
  result.salesSmsEnabled = toBool(data?.SalesSmsIsActivated, true);
  result.salesWhatsappEnabled = toBool(data?.SalesWhatsAppIsActivated, false);
  result.salesEmailEnabled = true; // always enabled/locked

  // Contact Settings - Service
  result.serviceCallsEnabled = toBool(data?.ServiceCallIsActivated, true);
  result.serviceSmsEnabled = toBool(data?.ServiceSmsIsActivated, true);
  result.serviceWhatsappEnabled = toBool(data?.ServiceWhatsAppIsActivated, false);
  result.serviceEmailEnabled = true; // always enabled/locked

  // Legacy fields for backwards compatibility
  result.whatsappEnabled = toBool(data?.ServiceWhatsAppIsActivated, false);
  result.emailPromotions = toBool(data?.ServiceEmailIsActivated, false);
  result.smsEnabled = toBool(data?.ServiceSmsIsActivated, true);

  return result;
};

// Initialize contact data from profile
export const initializeContactData = profileData => {
  // Extract mobileNumbers array - handle both array and object cases
  let mobiles = profileData?.mobileNumbers || [];

  // If mobileNumbers is an object (not an array), convert to array
  if (!Array.isArray(mobiles)) {
    mobiles = [];
  }

  // If no mobile numbers from array but we have primaryMobileNumber, use that
  const finalMobileNumbers =
    mobiles.length > 0
      ? mobiles
      : profileData?.primaryMobileNumber
        ? [{ value: profileData.primaryMobileNumber, isPrimary: true }]
        : [];

  // Process emails
  const emails = profileData?.emails || [];
  const emailList =
    Array.isArray(emails) && emails.length > 0
      ? emails
      : profileData?.contactEmail || profileData?.email
        ? [
            {
              value: profileData.contactEmail || profileData.email,
              isPrimary: true,
            },
          ]
        : [];

  return {
    mobileNumbers: finalMobileNumbers,
    emailList,
    primaryEmail: profileData?.primaryEmail,
    primaryMobileNumber: profileData?.primaryMobileNumber,
    deactivatedMobile: profileData?.deactivatedMobile,
  };
};

export default useProfile;
