export const SESSION = {
  EXPIRED_STATUS: 'SESSION_EXPIRED',
  ACTIVE: true,
  EXPIRED: false,
};

/**
 * Country product id's
 */
export const COUNTRY_PRODUCT_IDS = {
  PRODUCT_ID_1: 1, //car
  PRODUCT_ID_5: 5, //term
  PRODUCT_ID_12: 12, //bank account
  PRODUCT_ID_50: 50, //office insurance or sme
  PRODUCT_ID_18: 18, //mortgage loan
  PRODUCT_ID_6: 6, //bike insurance
  PRODUCT_ID_8: 8, //personal loan
  PRODUCT_ID_3: 3, //health insurance
  PRODUCT_ID_2: 2, //travel insurance
  PRODUCT_ID_7: 7, //credit card
  PRODUCT_ID_22: 22, //corporate health
  PRODUCT_ID_14: 14, //home insurance
  PRODUCT_ID_4: 4, //investment plan
  PRODUCT_ID_30: 30, //motor warranty
  PRODUCT_ID_31: 31, //credit score
  PRODUCT_ID_53: 53, //other investment/invest
  PRODUCT_ID_10: 10, //home loan
  PRODUCT_ID_11: 11, //car loans,
  PRODUCT_ID_56: 56, //critical-illness
};

export const URLProductMapping = {
  'term-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
  'health-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_3,
  'car-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
  'travel-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_2,
  'bike-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_6,
  'personal-loans/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_8,
  'business-insurance/sme-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_50,
  'mortgage-loan/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_18,
  'bank-accounts/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_12,
  'credit-cards/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_7,
  'investment-plans/invest': COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
  'motor-warranty': COUNTRY_PRODUCT_IDS.PRODUCT_ID_30,
  'other-investment/invest': COUNTRY_PRODUCT_IDS.PRODUCT_ID_53,
  'critical-illness/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_56,
  'home-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_14,
  'car-loans/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_11
};

const JourneyPlan = {
  CAR: 'Car',
  TERM: 'Term',
  HEALTH: 'Health',
  TRAVEL: 'Travel',
  CREDIT_CARD: 'Credit Card',
  PERSONAL_LOAN: 'Personal Loan',
  SME: 'Sme',
  INVESTMENT: 'Investment',
  BIKE: 'Bike',
  BANK: 'Bank Account',
  CORPORATE: 'Corporate',
  HOME: 'Home',
  MOTOR_WARRANTY: 'Motor',
  OTHER_INVESTMENT_INVEST: 'Other',
  CREDIT_SCORE: 'Credit Score',
  HOME_LOAN: 'Home Loan',
  CAR_LOANS: 'Car Loans',
  CRITICAL_ILLNESS: 'Critical Illness'
};

export const JourneyPrefixConstant = {
  'car-insurance/buy-insurance': JourneyPlan.CAR,
  'term-insurance/buy-insurance': JourneyPlan.TERM,
  'travel-insurance/buy-insurance': [JourneyPlan.TRAVEL],
  'health-insurance/buy-insurance': [JourneyPlan.HEALTH],
  'bike-insurance/buy-insurance': [JourneyPlan.BIKE],
  'credit-cards/apply': [JourneyPlan.CREDIT_CARD],
  'personal-loans/apply': [JourneyPlan.PERSONAL_LOAN],
  'business-insurance/sme-insurance': [JourneyPlan.SME],
  'investment-plans/invest': [JourneyPlan.INVESTMENT],
  'motor-warranty': [JourneyPlan.MOTOR_WARRANTY],
  'other-investment/invest': [JourneyPlan.OTHER_INVESTMENT_INVEST],
  'critical-illness/buy-insurance': [JourneyPlan.CRITICAL_ILLNESS],
  'home-insurance/buy-insurance': [JourneyPlan.HOME],
  'mortgage-loan/apply': [JourneyPlan.HOME_LOAN],
  'car-loans/apply': [JourneyPlan.CAR_LOANS]
};

export const JourneyTitle = {
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: JourneyPlan.CAR,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_5]: JourneyPlan.TERM,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_3]: JourneyPlan.HEALTH,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: JourneyPlan.TRAVEL,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_7]: JourneyPlan.CREDIT_CARD,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_8]: JourneyPlan.PERSONAL_LOAN,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_10]: JourneyPlan.HOME_LOAN,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_11]: JourneyPlan.CAR_LOANS,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_50]: JourneyPlan.SME,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_4]: JourneyPlan.INVESTMENT,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_6]: JourneyPlan.BIKE,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_12]: JourneyPlan.BANK,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_22]: JourneyPlan.CORPORATE,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: JourneyPlan.HOME,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_30]: JourneyPlan.MOTOR_WARRANTY,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_31]: JourneyPlan.CREDIT_SCORE,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_53]: JourneyPlan.OTHER_INVESTMENT_INVEST,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_56]: JourneyPlan.CRITICAL_ILLNESS,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: JourneyPlan.HOME,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_18]: JourneyPlan.HOME_LOAN
};

export const OCR_FIELD = [
  'mulkiyaUrls',
  'emiratesIdUrls',
  'driverEmiratesIdUrls',
  'drivingLicenseUrls',
  'driverDrivingLicenseUrls',
  'emiratesBackUrls',
  'emiratesFrontUrls',
  'vehicleClearanceCertificateUrls',
  'vehiclePassingCertificateUrls',
];

export const HEALTH_OCR_FIELD = [
  'visaPageUrls',
  'emiratesIdUrls',
  'sponsorVisaPageUrls',
  'sponsorEmiratesIdUrls'
];

export const MAX_OCR_ATTEMPT = 2;

export const OCR_ERROR = 'Incorrect document type uploaded. Please upload a correct document type with readable text.'

export const FIELD_MAX_SPACE = ['termAndCondition'];

export const FIELD_ID__FULLWIDTH = ['radio', 'checkboxRight', 'checkbox'];

export const SPECIAL_INPUTS = ['emiratesId', 'sponsorEmiratesId', 'comma',];

export const FIELD_TYPE = {
  UPLOAD: 'upload',
  INPUT: 'input',
  RADIO: 'radio',
  DROPDOWN: 'dropdown',
  DATE: 'date',
  CHECKBOX: 'checkbox',
  CHECKBOX_RIGHT: 'checkboxRight',
  CHECKBOX_LIST: 'checkboxList',
  ACCORDION: 'accordion',
  MULTISELECT_DROPDOWN: 'multiSelectDropdown',
  HEIGHT: 'height',
  MONTH_YEAR: 'monthyear',
  ISD_MOBILE: 'isdMobile',
  VIEW_MORE_CHECKBOX: 'viewMoreCheckbox',
}

export const PRODUCT_WITH_MEMBER = [2, 3];

export const FIELDS_WITH_LIMIT_VALIDATIONS = ['bankingValuationDD'];

// export const OTHER_OPTION = {
//   name: 'Other',
//   id: 85999
// }


export const OTHER_OPTION = (fieldId) => {
  switch(fieldId) {
    case "professionType": 
        return {
          "id": 72,
          "name": "Others"
        }
    case "creditCardDesignationDD": 
        return {
          "id": 72,
          "name": "Others"
        }
    default:
      return {
        name: 'Other',
        id: 85999
      }
  }
}

export const TWENTY_FOUR_HOURS = 1000 * 60 * 60 * 24;

export const FIELD_DATATYPE = {
  NUMBER: 2,
  STRING: '1',
  DATE_STRING: '5',
  ARRAY: '6',
  DROPDOWN: '2',
  BOOLEAN: 'boolean',
  MAGNUM: '4'
}

export const PRODUCT_ID_WITH_DIGITAL_SIGN = [4, 3];

export const FIELD_ID_INVESTMENT = [
  'salutation',
  'firstName',
  'lastName',
  'dateOfBirth',
  'gender',
  'homeReferenceMobileNumber',
  'email',
  'homeCountry',
  'smoker',
  'smokerQuantityDD',
  'xSmokerDD'
];

export const FIELD_ID_OTHER_THAN_1597 = [
  "isPepUser",
  "termAndCondition",
]
export const ELIGIBLE_FIELD_IDS_8 = [
  'employmentType',
  'industryTypeDD',
  'companyId',
  'hasUaeIncomeAccount',
  'hasAnotherActiveApplication',
  'currentExperience',
  'income'
]

export const ELIGIBLE_FIELD_IDS_8_NBQ = [
  'income',
  'hasReturnedChequeDD',
  'hasOverdueBillsDD',
  'varianceInSalaryDD',
  'hasUaeIncomeAccount',
  'aecbScoreDD'
]

export const ELIGIBLE_FIELD_IDS_7 = [
  'employmentType',
  'industryTypeDD',
  'companyId',
  'hasUaeIncomeAccount',
  'hasAnotherActiveApplication',
]


export const NETWORK_CONTACT = {
  MEDNET: '800 4882',
  NEXTCARE: '04 270 8000',
  NAS: '971 4 2111000',
  PCP: '04 270 8000',
  ADNIC: '800 8040',
  SUKOON: '800 785 666',
  DAMAN: '600 532626',
  DUBAI: "800 382467",
  CARE: "600 532273",
  NEURON: "971 4362 0600"
};

export const OCR_ENABLED = [1, 4, 5, 53, 56, 58];

export const DOCTYPE = {
  MULKIYA_URL: 4,
  DRIVING_LICENCE_URL: 3,
  EMIRATES_ID_URL: 2,
  VEHICLE_CLEARANCE_CERTIFICATE_URL1: 163,
  VEHICLE_CLEARANCE_CERTIFICATE_URL2: 943,
  VEHICLE_PASSING_CERTIFICATE_URL: 27,
}

export const COUNTRYID_DEFAULT_VALUE = {
  id: 53,
  name: 'United Arab Emirates (UAE)',
}

export const NI_SOURCE_ID = 14;

export const FORM_ERROR_MSG = "Oh no! There was a technical issue at our end. Please try again.";
export const MAGNUM_ERROR_MSG = "Oh no! Error Occurred while Loading Magnum Form";

export const COPY_ADDRESS = ["addressLine1", "addressLine2", "homeCountry"];

export const FIELD_ID_NOT_TOBE_READ_BY_OCR = ["professionType", "colorId"];

export const SUPPLIER_ID = {
  "NBQ": 101
}

export const PROD_HOST = "www.policybazaar.ae" || "www.paisabazaar.ae";

export const CAR_INS_TYPE = {
  "NEW_CAR": 1,
  "CHANGE_OWNERSHIP": 2,
  "RENEW_INS": 3,
  "USED_CAR": 4
}

export const CHECK_EMAIL_FIELD = [
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_53,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_56
];

export const NBQ_PRODUCTS = [
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_7,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_8,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_11,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_18
]

export const EVENT_NAME = {
  DETAILS_SUBMITTED: "DetailsSubmitted",
};

export const EVENT_ACTION = {
  DETAILS_SUBMITTED: "Details Submitted"
};

export const SINGLE_ENQURY_TAB_STEPS_PRODUCT = [
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_53,
  COUNTRY_PRODUCT_IDS.PRODUCT_ID_56
]
