/**
 * Miscellaneous utility functions.
 */
export default class MiscUtils {

  static isPospLead(utmSource) {
    return utmSource && utmSource == 'OfflineAffiliate';
  }

  static mode(arr) {
    // it will return mode of array but return will which is largest number if multiple number ocurrence are heightest
    const mode = {};
    let max = 0,
      count = 0;

    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];

      if (mode[item]) {
        mode[item]++;
      } else {
        mode[item] = 1;
      }

      if (count < mode[item]) {
        max = item;
        count = mode[item];
      }
      if (count == mode[item] && max < item) {
        max = item;
        count = mode[item];
      }
    }
    return max;
  }

  static maskInfo(info) {
    // Check if it's an email
    info = info.toString();
    if (info.includes('@')) {
      const [localPart, domain] = info.split('@');
      const maskedLocal = localPart[0] + localPart.slice(1).replace(/./g, '*');
      return maskedLocal + '@' + domain;
    }
    // If it's a phone number (assuming it's a 9-digit phone number)
    else if (/^\d{9}$/.test(info)) {
      return info.slice(0, 3) + '****' + info.slice(6);
    }
    return info; // Return original info if it doesn't match the pattern
  }

  /**
   * Checks if a string contains masked asterisks (e.g., for masked email/phone).
   * @param {string} [text=''] - The string to check.
   * @returns {boolean} True if '**' is present, false otherwise.
   */
  static isMaskedAsteriskPresent(text = '') {
    return text.includes('**');
  }

   static generateDataFromArray(updatedHealthMembers) {
    let healthMembers = [];

    if (updatedHealthMembers?.length) {
      let arrayHashmap = {};
      updatedHealthMembers.map((obj, index) => {
        if (arrayHashmap[obj.enquiryId]) {
          arrayHashmap[obj.enquiryId] = {
            ...arrayHashmap[obj.enquiryId],
            ...obj,
          };
        } else {
          arrayHashmap[obj.enquiryId] = {...obj};
        }
      });
      healthMembers = Object.values(arrayHashmap);
    }
    return healthMembers;
  }

  static createPhoneNumberValidation(callingCode) {
  if (callingCode === "971") {
    return {
      errorMessage: "Please enter a valid phone number",
      pattern: "(5){1}(0|2|4|5|6|8){1}[0-9]{7}$",
      type: "regex",
    };
  }
  return {
    pattern: "^[0-9]{5,13}$",
    errorMessage: "Please enter a valid mobile number",
    maxLength: 14,
    type: "regex",
  };
}

  static getValueAfterBreaking(value) {
    const indexOfDash = value.indexOf("-");
    if (indexOfDash !== -1) {
      const afterDash = value.substring(indexOfDash + 1); // Extract the part after "-"
      const beforeDash = value.substring(0, indexOfDash); // Extract the part before "_"
      return { afterDash, beforeDash };
    }
    return { afterDash: value, beforeDash: "" }; // Return empty strings if dash is not found
  }
    static removeNullUndefinedWithReduce(obj) {
    return Object.entries(obj)?.reduce((acc, [key, value]) => {
      if (value !== null && value !== undefined) {
        acc[key] =
          typeof value === 'object'
            ? removeNullUndefinedWithReduce(value)
            : value;
      }
      return acc;
    }, {});
  }

    static subtractArrayFromAnother(array1, array2) {
    let difference = array1.filter(element => !array2.includes(element));
    if (difference?.length) {
      difference = [...new Set(difference)];
    }
    return difference;
  }

    static getFilterValue(value, options, filtersId) {
    let _value = [];
    if (filtersId === 1) {
      _value = options?.filter((option) => !value?.some((val) => typeof val === 'object' && !Array.isArray(val) && val !== null ? val?.id == option?.id : val == option?.id ))
        .map((option) => option?.id?.toString());
    } else if (value && Array.isArray(value)) {
      _value = value?.map((val) => val?.id?.toString());
    } else {
      _value = [value?.id?.toString()];
    }
    return _value;
  }
}