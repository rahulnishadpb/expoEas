import { Platform } from 'react-native';
/**
 * Country product id's
 */
const COUNTRY_PRODUCT_IDS = {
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
  PRODUCT_ID_22: 22, //coorporate health
  PRODUCT_ID_14: 14, //home insurance
  PRODUCT_ID_4: 4, //investment plan
  PRODUCT_ID_30: 30, //motor warranty,
  PRODUCT_ID_20: 20, //commercial vehicle
  PRODUCT_ID_56: 56, //critical illness
  PRODUCT_ID_54: 54, //other investment
};

export const FirebaseCollections = {
  APPCONFIGS: 'appConfigs',
};

export const FirebaseDocuments = {
  DOCUMENT: Platform.OS === 'ios' ? 'ios' : 'android',
};

export const FirebaseConfigKeys = {
  LOGIN: 'login',
  FORCE_UPDATE_POPUP: 'forceUpdatePopup',
  HOME_CAMPAIGN_INFO : 'homeCampaignInfo'
};

const JourneyPlan = {
  CAR: 'Car Insurance',
  TERM: 'Term Insurance',
  HEALTH: 'Health Insurance',
  TRAVEL: 'Travel Insurance',
  CREDIT_CARD: 'Credit Cards',
  PERSONAL_LOAN: 'Personal Loan',
  OFFICE_INSURANCE: 'Office Plan',
  INVESTMENT: 'Investment Plan',
  BIKE: 'Bike Insurance',
  BANK: 'Bank Accounts',
  CORPORATE: 'Group Health Insurance',
  HOME: 'Home Insurance',
  MOTOR_WARRANTY: 'Car Warranty',
  COMMERCIAL: 'Commercial Vehicle Insurance',
};

export const frequencyOptions = [
    { name: 'Year', label: 'Yearly', id: 1 },
    { name: 'Month', label: 'Monthly', id: 12 },
    { name: 'Half-Year', label: 'Half Yearly', id: 2 },
    { name: 'Quater', label: 'Quaterly', id: 4 },
    { name: 'One-Time', label: 'One Time', id: 20 },
  ];

const JourneyTitle = {
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: JourneyPlan.CAR,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_5]: JourneyPlan.TERM,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_3]: JourneyPlan.HEALTH,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: JourneyPlan.TRAVEL,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_7]: JourneyPlan.CREDIT_CARD,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_8]: JourneyPlan.PERSONAL_LOAN,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_50]: JourneyPlan.OFFICE_INSURANCE,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_4]: JourneyPlan.INVESTMENT,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_6]: JourneyPlan.BIKE,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_12]: JourneyPlan.BANK,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_22]: JourneyPlan.CORPORATE,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: JourneyPlan.HOME,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_30]: JourneyPlan.MOTOR_WARRANTY,
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_20]: JourneyPlan.COMMERCIAL,
};

const URLProductMapping = {
  'term-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
  'bike-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_6,
  'sme-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_50,
  'health-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_3,
  'car-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
  'commercial-vehicle-insurance/buy-insurance':
    COUNTRY_PRODUCT_IDS.PRODUCT_ID_20,
  'bank-accounts/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_12,
  'credit-cards/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_7,
  'personal-loans/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_8,
  'travel-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_2,
  'investment-plans/invest': COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
  'motor-warranty': COUNTRY_PRODUCT_IDS.PRODUCT_ID_30,
  'home-insurance/buy-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_14,
  'group-health-insurance-hic': COUNTRY_PRODUCT_IDS.PRODUCT_ID_22,
};
const FallbackURLProductMapping = {
  'term-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
  'bike-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_6,
  'sme-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_50,
  'health-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_3,
  'car-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
  'commercial-vehicle-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_20,
  'bank-accounts/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_12,
  'credit-cards/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_7,
  'personal-loans/apply': COUNTRY_PRODUCT_IDS.PRODUCT_ID_8,
  'travel-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_2,
  'investment-plans': COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
  'motor-warranty': COUNTRY_PRODUCT_IDS.PRODUCT_ID_30,
  'home-insurance': COUNTRY_PRODUCT_IDS.PRODUCT_ID_14,
};
const URLProductMappingPreQuotes = {
  'term-insurance/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
  'term-insurance/buy-insurance/landing/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_5,
  'bike-insurance/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_6,
  'sme-insurance/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_50,
  'health-insurance/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_3,
  'car-insurance/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
  'commercial-vehicle-insurance/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_20,
  'bank-accounts/apply/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_12,
  'credit-cards/apply/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_7,
  'personal-loans/apply/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_8,
  'travel-insurance/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_2,
  'investment-plans/invest/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
  'motor-warranty/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_30,
  'home-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_14,
  'health-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_3,
  'car-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_1,
  'travel-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_2,
  'investment-plans/buy-insurance/': COUNTRY_PRODUCT_IDS.PRODUCT_ID_4,
};
const ProductToURLMapping = {
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_5]: 'term-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_6]: 'bike-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_50]: 'sme-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_3]: 'health-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: 'car-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_20]:
    'commercial-vehicle-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_12]: 'bank-accounts/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_7]: 'credit-cards/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_8]: 'personal-loans/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: 'travel-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_4]: 'investment-plans/invest',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_30]: 'motor-warranty',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: 'home-insurance',
};
const JourneyQuotesHeaderTitle = {
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_5]: 'Term Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_6]: 'Bike Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_50]: 'Sme Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_3]: 'Health Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: 'Car Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_20]:
    'commercial-vehicle-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_12]: 'bank-accounts/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_7]: 'credit-cards/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_8]: 'personal-loans/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: 'Travel Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_4]: 'Investment Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_30]: 'Motor warranty Plan',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: 'Home Insurance Plan',
};

const JourneyThankyouInsuranceTitle = {
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_5]: 'Term Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_6]: 'Bike Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_50]: 'Sme Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_3]: 'Health Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_1]: 'Car Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_20]:
    'commercial-vehicle-insurance/buy-insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_12]: 'bank-accounts/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_7]: 'credit-cards/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_8]: 'personal-loans/apply',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_2]: 'Travel Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_4]: 'Investment Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_30]: 'Motor warranty Insurance',
  [COUNTRY_PRODUCT_IDS.PRODUCT_ID_14]: 'Home Insurance Insurance',
};

const Nationality_NAME_IMAGE_ID = {
  1: {
    id: 1,
    name: 'Afghan',
    img: 'https://cdn.policybazaar.ae/nationaties/af.svg',
  },
  2: {
    id: 2,
    name: 'Albanian',
    img: 'https://cdn.policybazaar.ae/nationaties/al.svg',
  },
  3: {
    id: 3,
    name: 'Algerian',
    img: 'https://cdn.policybazaar.ae/nationaties/dz.svg',
  },
  4: {
    id: 4,
    name: 'American',
    img: 'https://cdn.policybazaar.ae/nationaties/us.svg',
  },
  5: {
    id: 5,
    name: 'Andorran',
    img: 'https://cdn.policybazaar.ae/nationaties/ad.svg',
  },
  6: {
    id: 6,
    name: 'Angolan',
    img: 'https://cdn.policybazaar.ae/nationaties/ao.svg',
  },
  7: {
    id: 7,
    name: 'Argentinian',
    img: 'https://cdn.policybazaar.ae/nationaties/ar.svg',
  },
  8: {
    id: 8,
    name: 'Armenian',
    img: 'https://cdn.policybazaar.ae/nationaties/am.svg',
  },
  9: {
    id: 9,
    name: 'Australian',
    img: 'https://cdn.policybazaar.ae/nationaties/au.svg',
  },
  10: {
    id: 10,
    name: 'Austrian',
    img: 'https://cdn.policybazaar.ae/nationaties/at.svg',
  },
  11: {
    id: 11,
    name: 'Azerbaijani',
    img: 'https://cdn.policybazaar.ae/nationaties/az.svg',
  },
  12: {
    id: 12,
    name: 'Bahamian',
    img: 'https://cdn.policybazaar.ae/nationaties/bs.svg',
  },
  13: {
    id: 13,
    name: 'Bahraini',
    img: 'https://cdn.policybazaar.ae/nationaties/bh.svg',
  },
  14: {
    id: 14,
    name: 'Bangladeshi',
    img: 'https://cdn.policybazaar.ae/nationaties/bd.svg',
  },
  15: {
    id: 15,
    name: 'Barbadian',
    img: 'https://cdn.policybazaar.ae/nationaties/bb.svg',
  },
  16: {
    id: 16,
    name: 'Belgian',
    img: 'https://cdn.policybazaar.ae/nationaties/be.svg',
  },
  17: {
    id: 17,
    name: 'Belizian',
    img: 'https://cdn.policybazaar.ae/nationaties/bz.svg',
  },
  18: {
    id: 18,
    name: 'Belorussian',
    img: 'https://cdn.policybazaar.ae/nationaties/by.svg',
  },
  19: {
    id: 19,
    name: 'Beninese',
    img: 'https://cdn.policybazaar.ae/nationaties/bj.svg',
  },
  20: {
    id: 20,
    name: 'Bhutanese',
    img: 'https://cdn.policybazaar.ae/nationaties/bt.svg',
  },
  21: {
    id: 21,
    name: 'Bolivian',
    img: 'https://cdn.policybazaar.ae/nationaties/bo.svg',
  },
  22: {
    id: 22,
    name: 'Bosnian',
    img: 'https://cdn.policybazaar.ae/nationaties/ba.svg',
  },
  23: {
    id: 23,
    name: 'Botswanan',
    img: 'https://cdn.policybazaar.ae/nationaties/bw.svg',
  },
  24: {
    id: 24,
    name: 'Brazilian',
    img: 'https://cdn.policybazaar.ae/nationaties/br.svg',
  },
  25: {
    id: 25,
    name: 'British',
    img: 'https://cdn.policybazaar.ae/nationaties/gb.svg',
  },
  26: {
    id: 26,
    name: 'Bruneian',
    img: 'https://cdn.policybazaar.ae/nationaties/bn.svg',
  },
  27: {
    id: 27,
    name: 'Bulgarian',
    img: 'https://cdn.policybazaar.ae/nationaties/bg.svg',
  },
  28: {
    id: 28,
    name: 'Burkinese',
    img: 'https://cdn.policybazaar.ae/nationaties/bf.svg',
  },
  29: {
    id: 29,
    name: 'Burmese',
    img: 'https://cdn.policybazaar.ae/nationaties/mm.svg',
  },
  30: {
    id: 30,
    name: 'Burundian',
    img: 'https://cdn.policybazaar.ae/nationaties/bi.svg',
  },
  31: {
    id: 31,
    name: 'Cambodian',
    img: 'https://cdn.policybazaar.ae/nationaties/kh.svg',
  },
  32: {
    id: 32,
    name: 'Cameroonian',
    img: 'https://cdn.policybazaar.ae/nationaties/cm.svg',
  },
  33: {
    id: 33,
    name: 'Canadian',
    img: 'https://cdn.policybazaar.ae/nationaties/ca.svg',
  },
  34: {
    id: 34,
    name: 'Cape Verdean',
    img: 'https://cdn.policybazaar.ae/nationaties/cv.svg',
  },
  35: {
    id: 35,
    name: 'Chadian',
    img: 'https://cdn.policybazaar.ae/nationaties/td.svg',
  },
  36: {
    id: 36,
    name: 'Chilean',
    img: 'https://cdn.policybazaar.ae/nationaties/cl.svg',
  },
  37: {
    id: 37,
    name: 'Chinese',
    img: 'https://cdn.policybazaar.ae/nationaties/cn.svg',
  },
  38: {
    id: 38,
    name: 'Colombian',
    img: 'https://cdn.policybazaar.ae/nationaties/co.svg',
  },
  39: {
    id: 39,
    name: 'Comorian',
    img: 'https://cdn.policybazaar.ae/nationaties/km.svg',
  },
  40: {
    id: 40,
    name: 'Congolese',
    img: 'https://cdn.policybazaar.ae/nationaties/cd.svg',
  },
  41: {
    id: 41,
    name: 'Costa Rican',
    img: 'https://cdn.policybazaar.ae/nationaties/cr.svg',
  },
  42: {
    id: 42,
    name: 'Croatian',
    img: 'https://cdn.policybazaar.ae/nationaties/hr.svg',
  },
  43: {
    id: 43,
    name: 'Cuban',
    img: 'https://cdn.policybazaar.ae/nationaties/cu.svg',
  },
  44: {
    id: 44,
    name: 'Cypriot',
    img: 'https://cdn.policybazaar.ae/nationaties/cy.svg',
  },
  45: {
    id: 45,
    name: 'Czech',
    img: 'https://cdn.policybazaar.ae/nationaties/cz.svg',
  },
  46: {
    id: 46,
    name: 'Danish',
    img: 'https://cdn.policybazaar.ae/nationaties/dk.svg',
  },
  47: {
    id: 47,
    name: 'Djiboutian',
    img: 'https://cdn.policybazaar.ae/nationaties/dj.svg',
  },
  48: {
    id: 48,
    name: 'Dominican',
    img: 'https://cdn.policybazaar.ae/nationaties/do.svg',
  },
  50: {
    id: 50,
    name: 'Dutch',
    img: 'https://cdn.policybazaar.ae/nationaties/nl.svg',
  },
  51: {
    id: 51,
    name: 'Ecuadorean',
    img: 'https://cdn.policybazaar.ae/nationaties/ec.svg',
  },
  52: {
    id: 52,
    name: 'Egyptian',
    img: 'https://cdn.policybazaar.ae/nationaties/eg.svg',
  },
  53: {
    id: 53,
    name: 'Emirati',
    img: 'https://cdn.policybazaar.ae/nationaties/ae.svg',
  },
  54: {
    id: 54,
    name: 'Eritrean',
    img: 'https://cdn.policybazaar.ae/nationaties/er.svg',
  },
  55: {
    id: 55,
    name: 'Estonian',
    img: 'https://cdn.policybazaar.ae/nationaties/ee.svg',
  },
  56: {
    id: 56,
    name: 'Ethiopian',
    img: 'https://cdn.policybazaar.ae/nationaties/et.svg',
  },
  57: {
    id: 57,
    name: 'Fijian',
    img: 'https://cdn.policybazaar.ae/nationaties/fj.svg',
  },
  58: {
    id: 58,
    name: 'Finnish',
    img: 'https://cdn.policybazaar.ae/nationaties/fi.svg',
  },
  59: {
    id: 59,
    name: 'French',
    img: 'https://cdn.policybazaar.ae/nationaties/fr.svg',
  },
  60: {
    id: 60,
    name: 'Gabonese',
    img: 'https://cdn.policybazaar.ae/nationaties/ga.svg',
  },
  61: {
    id: 61,
    name: 'Gambian',
    img: 'https://cdn.policybazaar.ae/nationaties/gm.svg',
  },
  62: {
    id: 62,
    name: 'Georgian',
    img: 'https://cdn.policybazaar.ae/nationaties/ge.svg',
  },
  63: {
    id: 63,
    name: 'German',
    img: 'https://cdn.policybazaar.ae/nationaties/de.svg',
  },
  64: {
    id: 64,
    name: 'Ghanaian',
    img: 'https://cdn.policybazaar.ae/nationaties/gh.svg',
  },
  65: {
    id: 65,
    name: 'Greek',
    img: 'https://cdn.policybazaar.ae/nationaties/gr.svg',
  },
  66: {
    id: 66,
    name: 'Greenland',
    img: 'https://cdn.policybazaar.ae/nationaties/gl.svg',
  },
  67: {
    id: 67,
    name: 'Grenadian',
    img: 'https://cdn.policybazaar.ae/nationaties/gd.svg',
  },
  68: {
    id: 68,
    name: 'Guatemalan',
    img: 'https://cdn.policybazaar.ae/nationaties/gt.svg',
  },
  69: {
    id: 69,
    name: 'Guinean',
    img: 'https://cdn.policybazaar.ae/nationaties/gn.svg',
  },
  70: {
    id: 70,
    name: 'Guyanese',
    img: 'https://cdn.policybazaar.ae/nationaties/gy.svg',
  },
  71: {
    id: 71,
    name: 'Haitian',
    img: 'https://cdn.policybazaar.ae/nationaties/ht.svg',
  },
  72: {
    id: 72,
    name: 'Honduran',
    img: 'https://cdn.policybazaar.ae/nationaties/hn.svg',
  },
  73: {
    id: 73,
    name: 'Hong Kong',
    img: 'https://cdn.policybazaar.ae/nationaties/hk.svg',
  },
  74: {
    id: 74,
    name: 'Hungarian',
    img: 'https://cdn.policybazaar.ae/nationaties/hu.svg',
  },
  75: {
    id: 75,
    name: 'Icelandic',
    img: 'https://cdn.policybazaar.ae/nationaties/is.svg',
  },
  76: {
    id: 76,
    name: 'Indian',
    img: 'https://cdn.policybazaar.ae/nationaties/in.svg',
  },
  77: {
    id: 77,
    name: 'Indonesian',
    img: 'https://cdn.policybazaar.ae/nationaties/id.svg',
  },
  78: {
    id: 78,
    name: 'Iranian',
    img: 'https://cdn.policybazaar.ae/nationaties/ir.svg',
  },
  79: {
    id: 79,
    name: 'Iraqi',
    img: 'https://cdn.policybazaar.ae/nationaties/iq.svg',
  },
  80: {
    id: 80,
    name: 'Irish',
    img: 'https://cdn.policybazaar.ae/nationaties/ie.svg',
  },
  81: {
    id: 81,
    name: 'Italian',
    img: 'https://cdn.policybazaar.ae/nationaties/it.svg',
  },
  82: {
    id: 82,
    name: 'Jamaican',
    img: 'https://cdn.policybazaar.ae/nationaties/jm.svg',
  },
  83: {
    id: 83,
    name: 'Japanese',
    img: 'https://cdn.policybazaar.ae/nationaties/jp.svg',
  },
  84: {
    id: 84,
    name: 'Jordanian',
    img: 'https://cdn.policybazaar.ae/nationaties/jo.svg',
  },
  85: {
    id: 85,
    name: 'Kazakh',
    img: 'https://cdn.policybazaar.ae/nationaties/kz.svg',
  },
  86: {
    id: 86,
    name: 'Kenyan',
    img: 'https://cdn.policybazaar.ae/nationaties/ke.svg',
  },
  87: {
    id: 87,
    name: 'Kittitians and Nevisians',
    img: 'https://cdn.policybazaar.ae/nationaties/ke.svg',
  },
  88: {
    id: 88,
    name: 'Kuwaiti',
    img: 'https://cdn.policybazaar.ae/nationaties/kw.svg',
  },
  89: {
    id: 89,
    name: 'Kyrgyz',
    img: 'https://cdn.policybazaar.ae/nationaties/kg.svg',
  },
  90: {
    id: 90,
    name: 'Laotian',
    img: 'https://cdn.policybazaar.ae/nationaties/la.svg',
  },
  91: {
    id: 91,
    name: 'Latvian',
    img: 'https://cdn.policybazaar.ae/nationaties/lv.svg',
  },
  92: {
    id: 92,
    name: 'Lebanese',
    img: 'https://cdn.policybazaar.ae/nationaties/lb.svg',
  },
  93: {
    id: 93,
    name: 'Liberian',
    img: 'https://cdn.policybazaar.ae/nationaties/lr.svg',
  },
  94: {
    id: 94,
    name: 'Libyan',
    img: 'https://cdn.policybazaar.ae/nationaties/ly.svg',
  },
  95: {
    id: 95,
    name: 'Liechtenstein',
    img: 'https://cdn.policybazaar.ae/nationaties/li.svg',
  },
  96: {
    id: 96,
    name: 'Lithuanian',
    img: 'https://cdn.policybazaar.ae/nationaties/lt.svg',
  },
  97: {
    id: 97,
    name: 'Luxembourg',
    img: 'https://cdn.policybazaar.ae/nationaties/lu.svg',
  },
  98: {
    id: 98,
    name: 'Macedonian',
    img: 'https://cdn.policybazaar.ae/nationaties/mk.svg',
  },
  99: {
    id: 99,
    name: 'Madagascan',
    img: 'https://cdn.policybazaar.ae/nationaties/mg.svg',
  },
  100: {
    id: 100,
    name: 'Malawian',
    img: 'https://cdn.policybazaar.ae/nationaties/mw.svg',
  },
  101: {
    id: 101,
    name: 'Malaysian',
    img: 'https://cdn.policybazaar.ae/nationaties/my.svg',
  },
  102: {
    id: 102,
    name: 'Maldivian',
    img: 'https://cdn.policybazaar.ae/nationaties/mv.svg',
  },
  103: {
    id: 103,
    name: 'Malian',
    img: 'https://cdn.policybazaar.ae/nationaties/ml.svg',
  },
  104: {
    id: 104,
    name: 'Maltese',
    img: 'https://cdn.policybazaar.ae/nationaties/mt.svg',
  },
  105: {
    id: 105,
    name: 'Mauritanian',
    img: 'https://cdn.policybazaar.ae/nationaties/mr.svg',
  },
  106: {
    id: 106,
    name: 'Mauritian',
    img: 'https://cdn.policybazaar.ae/nationaties/mu.svg',
  },
  107: {
    id: 107,
    name: 'Mexican',
    img: 'https://cdn.policybazaar.ae/nationaties/mx.svg',
  },
  108: {
    id: 108,
    name: 'Moldovan',
    img: 'https://cdn.policybazaar.ae/nationaties/md.svg',
  },
  109: {
    id: 109,
    name: 'MonÃƒÂ©gasque or Monacan',
    img: 'https://cdn.policybazaar.ae/nationaties/mc.svg',
  },
  110: {
    id: 110,
    name: 'Mongolian',
    img: 'https://cdn.policybazaar.ae/nationaties/mn.svg',
  },
  111: {
    id: 111,
    name: 'Montenegrin',
    img: 'https://cdn.policybazaar.ae/nationaties/me.svg',
  },
  112: {
    id: 112,
    name: 'Moroccan',
    img: 'https://cdn.policybazaar.ae/nationaties/ma.svg',
  },
  113: {
    id: 113,
    name: 'Mozambican',
    img: 'https://cdn.policybazaar.ae/nationaties/mz.svg',
  },
  114: {
    id: 114,
    name: 'Namibian',
    img: 'https://cdn.policybazaar.ae/nationaties/na.svg',
  },
  115: {
    id: 115,
    name: 'Nepalese',
    img: 'https://cdn.policybazaar.ae/nationaties/np.svg',
  },
  116: {
    id: 116,
    name: 'New Zealand',
    img: 'https://cdn.policybazaar.ae/nationaties/nz.svg',
  },
  117: {
    id: 117,
    name: 'Nicaraguan',
    img: 'https://cdn.policybazaar.ae/nationaties/ni.svg',
  },
  118: {
    id: 118,
    name: 'Nigerian',
    img: 'https://cdn.policybazaar.ae/nationaties/ng.svg',
  },
  120: {
    id: 120,
    name: 'North Korean',
    img: 'https://cdn.policybazaar.ae/nationaties/kp.svg',
  },
  121: {
    id: 121,
    name: 'Norwegian',
    img: 'https://cdn.policybazaar.ae/nationaties/no.svg',
  },
  122: {
    id: 122,
    name: 'Omani',
    img: 'https://cdn.policybazaar.ae/nationaties/om.svg',
  },
  123: {
    id: 123,
    name: 'Pakistani',
    img: 'https://cdn.policybazaar.ae/nationaties/pk.svg',
  },
  124: {
    id: 124,
    name: 'Palestinian',
    img: 'https://cdn.policybazaar.ae/nationaties/ps.svg',
  },
  125: {
    id: 125,
    name: 'Panamanian',
    img: 'https://cdn.policybazaar.ae/nationaties/pa.svg',
  },
  126: {
    id: 126,
    name: 'Papua New Guinean',
    img: 'https://cdn.policybazaar.ae/nationaties/pg.svg',
  },
  127: {
    id: 127,
    name: 'Paraguayan',
    img: 'https://cdn.policybazaar.ae/nationaties/py.svg',
  },
  128: {
    id: 128,
    name: 'Peruvian',
    img: 'https://cdn.policybazaar.ae/nationaties/pe.svg',
  },
  129: {
    id: 129,
    name: 'Filipino',
    img: 'https://cdn.policybazaar.ae/nationaties/ph.svg',
  },
  130: {
    id: 130,
    name: 'Polish',
    img: 'https://cdn.policybazaar.ae/nationaties/pl.svg',
  },
  131: {
    id: 131,
    name: 'Portuguese',
    img: 'https://cdn.policybazaar.ae/nationaties/pt.svg',
  },
  132: {
    id: 132,
    name: 'Qatari',
    img: 'https://cdn.policybazaar.ae/nationaties/qa.svg',
  },
  133: {
    id: 133,
    name: 'Romanian',
    img: 'https://cdn.policybazaar.ae/nationaties/ro.svg',
  },
  134: {
    id: 134,
    name: 'Russian',
    img: 'https://cdn.policybazaar.ae/nationaties/ru.svg',
  },
  135: {
    id: 135,
    name: 'Rwandan',
    img: 'https://cdn.policybazaar.ae/nationaties/rw.svg',
  },
  136: {
    id: 136,
    name: 'Salvadorean',
    img: 'https://cdn.policybazaar.ae/nationaties/sv.svg',
  },
  137: {
    id: 137,
    name: 'San Marino',
    img: 'https://cdn.policybazaar.ae/nationaties/sm.svg',
  },
  138: {
    id: 138,
    name: 'Saudi Arabian',
    img: 'https://cdn.policybazaar.ae/nationaties/sa.svg',
  },
  139: {
    id: 139,
    name: 'Scottish',
    img: 'https://cdn.policybazaar.ae/nationaties/gb-sct.svg',
  },
  140: {
    id: 140,
    name: 'Senegalese',
    img: 'https://cdn.policybazaar.ae/nationaties/sn.svg',
  },
  141: {
    id: 141,
    name: 'Serbian',
    img: 'https://cdn.policybazaar.ae/nationaties/rs.svg',
  },
  142: {
    id: 142,
    name: 'Seychellois',
    img: 'https://cdn.policybazaar.ae/nationaties/sc.svg',
  },
  143: {
    id: 143,
    name: 'Sierra Leonian',
    img: 'https://cdn.policybazaar.ae/nationaties/sl.svg',
  },
  144: {
    id: 144,
    name: 'Singaporean',
    img: 'https://cdn.policybazaar.ae/nationaties/sg.svg',
  },
  145: {
    id: 145,
    name: 'Slovak',
    img: 'https://cdn.policybazaar.ae/nationaties/sk.svg',
  },
  146: {
    id: 146,
    name: 'Slovenian',
    img: 'https://cdn.policybazaar.ae/nationaties/si.svg',
  },
  147: {
    id: 147,
    name: 'Solomon Islands',
    img: 'https://cdn.policybazaar.ae/nationaties/sb.svg',
  },
  148: {
    id: 148,
    name: 'Somali',
    img: 'https://cdn.policybazaar.ae/nationaties/so.svg',
  },
  149: {
    id: 149,
    name: 'South African',
    img: 'https://cdn.policybazaar.ae/nationaties/za.svg',
  },
  150: {
    id: 150,
    name: 'South Korean',
    img: 'https://cdn.policybazaar.ae/nationaties/kr.svg',
  },
  151: {
    id: 151,
    name: 'Spanish',
    img: 'https://cdn.policybazaar.ae/nationaties/es.svg',
  },
  152: {
    id: 152,
    name: 'Sri Lankan',
    img: 'https://cdn.policybazaar.ae/nationaties/lk.svg',
  },
  153: {
    id: 153,
    name: 'Sudanese',
    img: 'https://cdn.policybazaar.ae/nationaties/sd.svg',
  },
  154: {
    id: 154,
    name: 'Surinamese',
    img: 'https://cdn.policybazaar.ae/nationaties/sr.svg',
  },
  155: {
    id: 155,
    name: 'Swazi',
    img: 'https://cdn.policybazaar.ae/nationaties/sz.svg',
  },
  156: {
    id: 156,
    name: 'Swedish',
    img: 'https://cdn.policybazaar.ae/nationaties/se.svg',
  },
  157: {
    id: 157,
    name: 'Swiss',
    img: 'https://cdn.policybazaar.ae/nationaties/ch.svg',
  },
  158: {
    id: 158,
    name: 'Syrian',
    img: 'https://cdn.policybazaar.ae/nationaties/sy.svg',
  },
  159: {
    id: 159,
    name: 'Taiwanese',
    img: 'https://cdn.policybazaar.ae/nationaties/tw.svg',
  },
  160: {
    id: 160,
    name: 'Tajik',
    img: 'https://cdn.policybazaar.ae/nationaties/tj.svg',
  },
  161: {
    id: 161,
    name: 'Tanzanian',
    img: 'https://cdn.policybazaar.ae/nationaties/tz.svg',
  },
  162: {
    id: 162,
    name: 'Thai',
    img: 'https://cdn.policybazaar.ae/nationaties/th.svg',
  },
  163: {
    id: 163,
    name: 'Togolese',
    img: 'https://cdn.policybazaar.ae/nationaties/tg.svg',
  },
  164: {
    id: 164,
    name: 'Trinidadian/Tobagonian',
    img: 'https://cdn.policybazaar.ae/nationaties/tt.svg',
  },
  165: {
    id: 165,
    name: 'Tunisian',
    img: 'https://cdn.policybazaar.ae/nationaties/tn.svg',
  },
  166: {
    id: 166,
    name: 'Turkish',
    img: 'https://cdn.policybazaar.ae/nationaties/tr.svg',
  },
  167: {
    id: 167,
    name: 'Turkmen',
    img: 'https://cdn.policybazaar.ae/nationaties/tm.svg',
  },
  168: {
    id: 168,
    name: 'Tuvaluan',
    img: 'https://cdn.policybazaar.ae/nationaties/tv.svg',
  },
  169: {
    id: 169,
    name: 'Ugandan',
    img: 'https://cdn.policybazaar.ae/nationaties/ug.svg',
  },
  170: {
    id: 170,
    name: 'Ukrainian',
    img: 'https://cdn.policybazaar.ae/nationaties/ua.svg',
  },
  171: {
    id: 171,
    name: 'Uruguayan',
    img: 'https://cdn.policybazaar.ae/nationaties/uy.svg',
  },
  172: {
    id: 172,
    name: 'Uzbek',
    img: 'https://cdn.policybazaar.ae/nationaties/uz.svg',
  },
  173: {
    id: 173,
    name: 'Vanuatuan',
    img: 'https://cdn.policybazaar.ae/nationaties/vu.svg',
  },
  174: {
    id: 174,
    name: 'Vatican City',
    img: 'https://cdn.policybazaar.ae/nationaties/va.svg',
  },
  175: {
    id: 175,
    name: 'Venezuelan',
    img: 'https://cdn.policybazaar.ae/nationaties/ve.svg',
  },
  176: {
    id: 176,
    name: 'Vietnamese',
    img: 'https://cdn.policybazaar.ae/nationaties/vn.svg',
  },
  177: {
    id: 177,
    name: 'Western Samoan',
    img: 'https://cdn.policybazaar.ae/nationaties/ws.svg',
  },
  178: {
    id: 178,
    name: 'Yemeni',
    img: 'https://cdn.policybazaar.ae/nationaties/ye.svg',
  },
  179: {
    id: 179,
    name: 'Yugoslav',
    img: 'https://cdn.policybazaar.ae/nationaties/yt.svg',
  },
  180: {
    id: 180,
    name: 'Zairean',
    img: 'https://cdn.policybazaar.ae/nationaties/ph.svg',
  },
  181: {
    id: 181,
    name: 'Zambian',
    img: 'https://cdn.policybazaar.ae/nationaties/zm.svg',
  },
  182: {
    id: 182,
    name: 'Zimbabwean',
    img: 'https://cdn.policybazaar.ae/nationaties/zw.svg',
  },
  183: {
    id: 183,
    name: 'Antiguans',
    img: 'https://cdn.policybazaar.ae/nationaties/ag.svg',
  },
  184: {
    id: 184,
    name: 'Barbudans',
    img: 'https://cdn.policybazaar.ae/nationaties/ag.svg',
  },
  185: {
    id: 185,
    name: 'Herzegovinian',
    img: 'https://cdn.policybazaar.ae/nationaties/ba.svg',
  },
  186: {
    id: 186,
    name: 'Israeli',
    img: 'https://cdn.policybazaar.ae/nationaties/il.svg',
  },
  187: {
    id: 187,
    name: 'Welsh',
    img: 'https://cdn.policybazaar.ae/nationaties/gb.svg',
  },
  188: {
    id: 188,
    name: 'Saint Lucia',
    img: 'https://cdn.policybazaar.ae/nationaties/lc.svg',
  },
  189: {
    id: 189,
    name: 'Ivorian',
    img: 'https://cdn.policybazaar.ae/naionaties/civ.svg',
  },
};
const QuickFilterJson = {
  1: {
    Sort: {filterSortMasterId: 0, displayName: 'Sort'},
    'Car Value (AED)': {filterSortMasterId: 5, displayName: 'Car Value'},
    'Plan Types': {filterSortMasterId: 2, displayName: 'Plan Types'},
    'Repair Types': {filterSortMasterId: 23, displayName: 'Repair Types'},
    Insurers: {filterSortMasterId: 1, displayName: 'Insurers'},
  },
  5: {
    Sort: {filterSortMasterId: 0, displayName: 'Sort'},
    'Life Cover (AED)': {filterSortMasterId: 5, displayName: 'Life Cover'},
    'Policy Term (Years)': {filterSortMasterId: 4, displayName: 'Policy Term'},
    'Payment Frequency': {
      filterSortMasterId: 9,
      displayName: 'Payment Frequency',
    },
    'Plan Types': {filterSortMasterId: 2, displayName: 'Plan Types'},
    Features: {filterSortMasterId: 6, displayName: 'Features'},
    Insurers: {filterSortMasterId: 1, displayName: 'Insurers'},
    'Pay Term': {filterSortMasterId: 25, displayName: 'Pay Term'},
  },
  2: {
    Sort: {filterSortMasterId: 0, displayName: 'Sort'},
    'Life Cover (AED)': {filterSortMasterId: 5, displayName: 'Life Cover'},
    'Policy Term (Years)': {filterSortMasterId: 4, displayName: 'Policy Term'},
    'Payment Frequency': {
      filterSortMasterId: 9,
      displayName: 'Payment Frequency',
    },
    'Plan Types': {filterSortMasterId: 2, displayName: 'Plan Types'},
    Features: {filterSortMasterId: 6, displayName: 'Features'},
    Insurers: {filterSortMasterId: 1, displayName: 'Insurers'},
    'Pay Term': {filterSortMasterId: 25, displayName: 'Pay Term'},
  },
  4: {
    'Plan Types': {filterSortMasterId: 2, displayName: 'Plan Types'},
    'Sum Insured': {filterSortMasterId: 5, displayName: 'Sum Insured'},
    'Pay Term': {filterSortMasterId: 25, displayName: 'Pay Term'},
    Insurers: {filterSortMasterId: 1, displayName: 'Insurers'},
  },
};

export const RENEWAL_CASE = {
  GREEN: 'GREEN',
  AMBER: 'AMBER',
  RED: 'RED',
};

export const QuotesAPIDelay = [0, 2, 4, 6, 10, 13, 16, 19, 22, 25];

export const constantsKeys = {
  PREQUOTES: 'PREQUOTE',
  VERIFIED_USER: 'verifiedUser',
  ADVANTAGE: 'Advantage',
  GROWTH_CALC: 'Growth Calculator',
  CALC_TEXT: 'Calculate the best returns for you',
  CALCULATE: 'Calculate Now',
  KNOW_MORE: 'Know More',
  VIEW_LESS: 'View Less',
  PLAN_TYPES: 'Plan Types',
};

export const REDIRECT = 'REDIRECT';
export const POPUP = 'POPUP';
export const ILLUSTRATION = 'Get Illustration';
export const KNOW_MORE = 'Know More';
export const LUMSUM = 'Lumpsum Payout';
export const RETURNS = '5 Yr Returns';
export const LIMIT_AED = 'Sum Insured (AED)';
export const YOUR_STRATEGY = 'Your Strategy';
export const PLAN_DETAILS = 'Plan Details';
export const FUND_DETAILS = 'Fund Details';
export const STRATEGY = 'Strategy';
export const LIMITED_PAY_TITLE = 'Save money with limited pay';
export const LIMITED_PAY_DESCRIPTION = 'Pay for limited period of time, enjoy cover for full period';
export const SAVE_MONEY = 'Save Money Now';
export const SAVE_UPTO = 'Save upto';
export const LIMITED_PAY_TERM = 'LIMITED PAY TERM';
export const OTP_REQUIRED_ON_QUOTES = 3;
export const CAR_VALUE_TOOLTIP =
'It is the current valuation of the vehicle in the market. It is the maximum amount of compensation you can claim from the insurance company in the event of the complete loss of a vehicle due to an accident.';
export const CAR_VALUE_NOTE = ['Note: The car value range shown is a guide, and is subject to approval from the insurance company. Final premium may vary based on the car value approved by the chosen insurer.',
  "Amount you'll receive in case of total damage or theft of your car. It doesn't affect your car's resale value.",
];
export const IDV_OPTIONS = [
  {
    id: 1,
    type: 'radio',
    name: 'Choose Your Car Value',
  },
  {
    id: 2,
    type: 'radio',
    name: 'Recommended Car Value',
  },
  {
    id: 3,
    type: 'radio',
    name: 'What should be my Car Value?',
    info: "Your Car value should be 15% less then your previous year policy's car value. Refer to your previous car policy.",
    inputLabel: 'Enter your previous policy Car Value',
  },
  ];
export {
  COUNTRY_PRODUCT_IDS,
  QuickFilterJson,
  JourneyTitle,
  URLProductMapping,
  URLProductMappingPreQuotes,
  Nationality_NAME_IMAGE_ID,
  ProductToURLMapping,
  JourneyQuotesHeaderTitle,
  FallbackURLProductMapping,
  JourneyThankyouInsuranceTitle,
};
