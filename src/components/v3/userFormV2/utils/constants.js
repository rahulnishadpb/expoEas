

export const DEVICE_UUID = "deviceUuid";
export const SOURCE_ID = "sourceId";
export const DEVICE_ID = "deviceId";
export const VISIT_ID = (productId = "") => `visitId_${productId}`;
export const REFERER_URL = "refererUrl";
export const AGENT_ID = "AgentId";
export const X_API_KEY = "x-api-key";
export const ENQUIRY_ID = "enquiryId";
export const AUTHORIZATION = "authorization";
export const ACCEPT_LANGUAGE = "accept-language";

export const USER_CLICK = {
   PREV: "prev",
   NEXT: "next",
   PROCEED: "proceed",
};

export const FIELD_TYPE = {
   INPUT: "input",
   DATE: "date",
   DOB_PICKER: "dobPicker",
   SELECT: "select",
   MOBILE: "mobile",
   ALT_MOBILE: "altMobile",
   SWITCH_BUTTON: "switchButton",
   VIEW_MORE_CHECKBOX: "viewMoreCheckbox",
   RADIO: "radio",
   UPLOAD: "upload",
   MULTI_SELECT: "multiSelect",
   DATE_RANGE: "dateRange",
   DATE_TIME: "dateTime",
   MISCLLEANEOUS: "miscellaneous",
   INFO: "info", // product specific component (miscellaneous)
   MEMBER_DETAILS: "memberDetails", // product specific component (miscellaneous)
   FAMILY_DETAILS: "familyDetails", // product specific component (miscellaneous)
   COUNTRY_PAGES: "countryPages", // product specific component   (miscellaneous)
   INPUT_WITH_SLIDER: "inputWithSlider",
   INCOME_SELECT: "incomeSelect",
   CHECK_BOX: "checkBox",
   PROCEED: "proceed",
   DEFAULT: "default",
   DATE_TIME_SLOT_PICKER: "dateTimeSlotPicker"
};

export const COUNT_ACTION_TYPE = {
   ADD: "add",
   SUBTRACT: "subtract",
};

export const CACHE = "cache";

export const LOADER_CLASS = {
   LOADER_FORM: "loader--form",
   LOADER_DOTS_CONTAINER: "loader--dots-container",
   SMALL_LOADER_DOTS: "small--loader-dots",
   SELECT_LOADER: "select--loader",
   HEADER_LOADER: "header--loader",
};

export const VALIDATE_TYPE = {
   REQUIRED: "required",
   REGEX: "regex",
   RANGE: "range",
   DATE: "date",
   MISCLLEANEOUS: "miscellaneous",
};

export const VALIDATE_SUB_TYPE = {
   AGE: "age",
   DATE: "date",
   NUMBER: "number",
   MEMBER: "member",
   UNIQUE: "unique",
   LENGTH: "length",
};

export const EVENTS = {
   JOURNEY_TRACKING: "journeyTracking",
   LEAD_SUBMITTED: "leadSubmitted",
   EMAIL_CAPTURED: "emailCaptured",
   PHONE_NUMBER_CAPTURED: "phoneNumberCaptured",
   FORM_SUBMIT_SUCCESS: "formSubmitSuccess",
};

/**
 * Disable fields for event capaturing on setValue action
 */
export const DISABLE_FIELD = {
   GTM: ["name", "email", "dateOfBirth", "mobileNumber", "altMobileNumber"],
   WEB_ENGAGE: ["name", "dateOfBirth", "altMobileNumber", "whatsappEnabled"],
};

export const DATE = {
   TODAY: "Today",
   TOMMORROW: "Tommorrow",
};

export const ALIAS_TEXT = {
   CURRENT_DATE: "${CURRENT_DATE}",
   UP_TO_ONE_YEAR_FROM_START_DATE: "${UP_TO_ONE_YEAR_FROM_START_DATE}",
}

export const DATE_DEFAULT_FORMAT = "DD/MM/YYYY";
export const DATE_TIME_FORMAT = "DD/MM/YYYY HH:mm:ss";

export const KEY = {
   ARROW_UP: "ArrowUp",
   ARROW_DOWN: "ArrowDown",
   ENTER: "Enter",
};

/**
 * @usecase : CustomSelect_v2 , CustomUpload_v2
 */
export const SET_TYPE = {
   VALUE: "value",
   OPTIONS: "options",
   ERROR: "error",
   SUBMIT: "submit",
   SET_DEPENDENT: "setDependent",
   UNSET_DEPENDENT: "unsetDependent",
};

/**
 * @usecase : FieldsSummary Value Mapping
 * car product --> fieldId -> proofType
 */
export const PROOF_TYPE_VALUE_MAPPING = {
   1: "No-Claim letter",
   2: "Self declaration form",
};

/**
 * @usecase : switch between jry
 */
export const SWITCH_JOURNEY = {
   1: {
      MANUAL: "manual",
      OCR: "ocr",
   },
};

/**
 * @usecase : CustomUpload_v2 (car product)
 *
 */
export const UPLOAD_INSTRUCTION = [
   {
      imgUrl: "https://cdn.policybazaar.ae/pbuae/images/circle-light-check.svg",
      imgAlt: "circle light check",
      text: "Do not upload cropped/photocopies of ID card",
   },
   {
      imgUrl: "https://cdn.policybazaar.ae/pbuae/images/circle-light-check.svg",
      imgAlt: "circle light check",
      text: "Photo should not be blurry.",
   },
   {
      imgUrl: "https://cdn.policybazaar.ae/pbuae/images/circle-light-check.svg",
      imgAlt: "circle light check",
      text: " Place the ID card on flat color background while taking the picture.",
   },
];

export const GENDER_OPTIONS = [
   {
      name: "Male",
      id: 1,
   },
   {
      name: "Female",
      id: 2,
   },
];

export const PLAN_TYPE = {
   THRID_PARTY: 1,
   COMPREHENSIVE: 2,
}

export const CountryProductIds = {
    CAR_INSURANCE: 1,
    TRAVEL_INSURENCE: 2,
    HEALTH_INSURANCE: 3,
    INVESTMENT: 4,
    TERM_INSURANCE: 5,
    TW_INSURANCE: 6,
    CREDIT_CARDS: 7,
    PERSONAL_LOANS: 8,
    REMITTANCE: 9,
    HOME_LOANS: 10,
    CAR_LOANS: 11,
    BANK_ACCOUNTS: 12,
    SME_INSURANCE: 13,
    HOME_INSURANCE: 14,
    PENSION: 15,
    HOME: 17,
    INTERNATIONAL_MORTRAGES_LOANS: 18,
    INTERNATIONAL_MARKETING: 19,
    COMMERCIAL_VEHICLES: 20,
    INTERNATION_TELE_CONSULTATION: 21,
    GROUP_HEALTH: 22,
    INTERNATIONAL_MUTUAL_FUNDS: 23,
    SAUDI_ARABIA_CREDIT_CARDS: 24,
    SAUDI_ARABIA_PERSONAL_LOAN: 25,
    BAHRAIN_CREDIT_CARDS: 26,
    BAHRAIN_PERSONAL_LOAN: 27,
    MOTOR_FLEET_INSURANCE: 29,
    MOTOR_WARRANTY: 30,
    CREDIT_SCORE: 31,
    D_AND_O: 33,
    MEDICAL_MALPRACTICE: 34,
    COMMERCIAL_GENERAL_LIABILITY: 35,
    PRODUCT_LIABILITY: 36,
    PROFESSIONAL_INDEMNITY: 37,
    COMMERCIAL_CRIME_INSURANCE: 38,
    PUBLIC_LIABILITY: 39,
    CYBER_RISK_INSURANCE: 40,
    WORKMEN_COMPENSATION: 41,
    CONSTRUCTION_ALL_RISK: 42,
    ERECTION_ALL_RISK: 43,
    MACHINERY_BREAKDOWN: 44,
    CONTRACTORS_PLANT_MACHINERY: 45,
    FIRE_ALLIED_PERILS: 46,
    BUSINESS_INTERRUPTION_INSURANCE: 47,
    MARINE_INSURANCE: 48,
    EVENT_INSURANCE: 49,
    YACHT_INSURANCE: 54,
    GROUP_LIFE: 55,
    CRITICAL_ILLNESS: 56,
    TRADE_CREDIT_INSURANCE: 57,
    INCOME_PROTECTION: 58
};

