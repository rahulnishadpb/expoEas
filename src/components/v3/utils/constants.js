/**
 * Created by awadhesh on 26/9/18.
 */
export const JourneyConstant = {
    CAR: 'CAR',
    HOME_PAGE: 'HOME_PAGE',
    TERM: 'TERM',
    HEALTH: 'HEALTH',
    TRAVEL: 'TRAVEL',
    INVESTMENT: 'INVESTMENT',
    PERSONAL_LOAN: 'PERSONAL_LOAN',
    CREDIT_CARD: 'CREDIT_CARD',
    BIKE: 'BIKE',
    SME: 'SME',
    MORTGAGE_LOANS: 'MORTGAGE_LOANS',
    CREDIT_SCORE: 'CREDIT_SCORE'
};

export const EVENTS = {
    TALK_TO_EXPERT: "talkToExpert",
}

export const RouteConstant = {
    HOME_PAGE: '',
    HOME_SERVER: 'home',
    NOT_FOUND: 'not-found',
    SAMPLE: 'sample',
    THANK_YOU: 'Thank You',
    TERM: 'term',
    TERM_NOT_FOUND: 'term-not-found',
    QUOTE: 'quote',
    INVESTMENT: 'investment',
    INVESTMENT_NOT_FOUND: 'investment-not-found',
    INVESTMENT_HOME: 'investment-home',
    LEGAL_ADMIN_POLICY: 'legal-and-admin-policies',
    ABOUT_US: 'about-us',
    CONTACT_US: 'contact-us'
};

export const ReducerConstant = {
    ROUTE_REDUCER: 'routeReducer',
    PREQUOTE_REDUCER: 'prequoteReducer',
    OCR_FILE_REDUCER: 'ocrFileReducer',
    FILTERS_REDUCER: 'filtersReducer',
    DYNAMIC_PROPS: 'dynamicProps',
};

export const THEME = {
    LIGHT: 'light',
    DARK: 'dark'
}

export const EnvConstant = {
    PROD: 'production',
    QA: 'qa',
    DEV: 'development'
};

export const ProductJourneyMap = {
    1: JourneyConstant.CAR,
    2: JourneyConstant.TRAVEL,
    3: JourneyConstant.HEALTH,
    4: JourneyConstant.INVESTMENT,
    5: JourneyConstant.TERM,
    6: JourneyConstant.BIKE,
    7: JourneyConstant.CREDIT_CARD,
    8: JourneyConstant.PERSONAL_LOAN,
    13: JourneyConstant.SME,
    18: JourneyConstant.MORTGAGE_LOANS,
    17: JourneyConstant.HOME_PAGE,
    31: JourneyConstant.CREDIT_SCORE
};

export const ProductIdsWithName = {
    0: "",
    1: "Car Insurance",
    2: "Travel Insurance",
    3: "Health Insurance",
    4: "Investment",
    5: "Term Insurance",
    6: "Bike Insurance",
    7: "Credit Cards",
    8: "Personal Loans",
    9: "Remittance",
    10: "Home Loans",
    11: "Car Loans",
    12: "Bank Accounts",
    13: "SME Insurance",
    14: "Home Insurance",
    15: "Pension",
    16: "Two Wheeler",
    17: "Home",
    18: "Home Loans",
    19: "Azizi Lead Campaign",
    20: "Commercial Vehicle",
    21: "International Tele-Consultation",
    22: "Group Health Insurance",
    23: "International Mutual Funds",
    24: "Saudi Arabia Credit Cards",
    25: "Saudi Arabia Personal Loan",
    26: "Bahrain Credit Cards",
    27: "Bahrain Personal Loan",
    29: "International Motor Fleet",
    30: "International Warranty",
    31: "Credit Score",
    33: "D&O",
    34: "Medical Malpractice",
    35: "Commercial General liability",
    37: "Professional indemnity",
    38: "Commercial Crime Insurance",
    42: "Construction All Risk",
    36: "Product liability",
    39: "Public liability",
    40: "Cyber risk Insurance",
    41: "Workers compensation",
    43: "Erection all risk",
    44: "Machinery breakdown",
    45: "Contractors plant & machinery",
    46: "Fire & allied perils",
    47: "Business interruption Insurance",
    48: "Marine Insurance",
    49: "Event Insurance",
    50: "SME Insurance",
    54: "Yacht Insurance",
    55: "Group Life Insurance",
    56: "Critical Illness",
    "default": ""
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

export const SCHEMA_ENABLED_PRODUCT = [
    CountryProductIds.TERM_INSURANCE,
    CountryProductIds.INVESTMENT,
    CountryProductIds.MARINE_INSURANCE,
    CountryProductIds.YACHT_INSURANCE,
    CountryProductIds.SME_INSURANCE,
    CountryProductIds.PRODUCT_LIABILITY,
    CountryProductIds.PUBLIC_LIABILITY,
    CountryProductIds.D_AND_O,
    CountryProductIds.MEDICAL_MALPRACTICE,
    CountryProductIds.COMMERCIAL_GENERAL_LIABILITY,
    CountryProductIds.GROUP_HEALTH,
    CountryProductIds.MOTOR_FLEET_INSURANCE,
    CountryProductIds.PROFESSIONAL_INDEMNITY,
    CountryProductIds.COMMERCIAL_CRIME_INSURANCE,
    CountryProductIds.CYBER_RISK_INSURANCE,
    CountryProductIds.WORKMEN_COMPENSATION,
    CountryProductIds.CONSTRUCTION_ALL_RISK,
    CountryProductIds.ERECTION_ALL_RISK,
    CountryProductIds.MACHINERY_BREAKDOWN,
    CountryProductIds.CONTRACTORS_PLANT_MACHINERY,
    CountryProductIds.FIRE_ALLIED_PERILS,
    CountryProductIds.BUSINESS_INTERRUPTION_INSURANCE,
    CountryProductIds.EVENT_INSURANCE,
    CountryProductIds.GROUP_LIFE,
    CountryProductIds.TRADE_CREDIT_INSURANCE,
]

export const CategoriesProductIds = {
    INSURANCE: {
        1: "Car Insurance",
        2: "Travel Insurance",
        3: "Health Insurance",
        4: "Investment",
        5: "Term Insurance",
        6: "Bike Insurance",
        9: "Remittance",
        13: "SME Insurances",
        14: "Home Insurance",
        15: "Pension",
        16: "TwoWheeler",
        17: "Home",
        // 18: "Home Loans",   // review page requirement.
        19: "Azizi Lead Campaign",
        20: "Commercial Vehicle",
        21: "International Tele-Consultation",
        22: "Group Health Insurance",
        23: "International Mutual Funds",
        29: "International MotorFleet",
        30: "International Warranty",
    },
    BANKING: {
        7: "Credit Cards",
        8: "Personal Loans",
        10: "Home Loans",
        11: "Car Loans",
        12: "Bank Accounts",
        18: "International Mortgages Loans",
        24: "Saudi Arabia Credit Cards",
        25: "Saudi Arabia Personal Loan",
        26: "Bahrain Credit Cards",
        27: "Bahrain Personal Loan",
        31: "Credit Score",
    }
}

export const EventPositions = {
    HEADER: "Header",
    SIDEBAR: "Sidebar",
    HAMBURGERMENU: "HamburgerMenu",
    QUOTES: 'quotes',
    OFFER_BANNER_RIGHT: 'OfferBannerRight',
    BOTTOM_CTA: 'BOTTOM_STICKED_CTA',
    CALCULATOR: {
        BMI_CALCULATOR: 'BmiCalculator',
        CALORIE_CALCULATOR: 'CalorieCalculator',
        SIP_CALCULATOR: 'SipCalculator',
        TERM_CALCULATOR: "TermCalculator",
        GRATUITY_CALCULATOR: "GratuityCalculator",
        1: 'CarCalculator', // CAR_CALCULATOR
        3: 'HealthCalculator',// HEALTH_CALCULATOR
        8: 'PersonalLoansCalculator', // PERSONAL_LOANS_CALCULATOR
        11: 'CarLoansCalculator', //CAR_LOANS_CALCULATOR
        18: 'InternationalMortgagesLoans' // INTERNATIONAL_MORTRAGES_LOANS_CALCULATOR
    },
    QUOTES_FILTER_OPTIONS: "quotesFilter",
    CREDIT_SCORE_METER: 'creditScoreMeter',
    PAGE: 'Page',
    FOOTER_POPUP: 'FooterPopup',
    EXIT_INTENT: 'ExitIntent',
    BUSINESS_INSURANCE: "businessInsurance",
    FAQ: 'FAQ',
    CUSTOMER_CALLBACK: "customerCallBack",
    WHATSAPP_ICON: "WA_icon_bottom",
    GLOSSARY: {
        [CountryProductIds.HEALTH_INSURANCE]: 'health_glossary'
    },
    FUNDS_TABLE: "fundsTable",
    HEALTH_QUOTES_FILTER: "HealthquotesFilter"
}
export const TravelCategoryOptions = {
    Individual: 5,
    Family: 1,
    Groups: 3
};

export const JourneyNames = {
    CREDIT_CARD: 'Credit Cards',
    CREDIT_SCORE: 'Credit Score',
    PERSONAL_LOAN: 'Personal Loans',
};

export const DEFAULT_DOMAIN_ID = 1;

export const CRITICAL_URLs = [
    // 'car-insurance',
    // 'car-test'
    // 'personal-loans'
]

export const SEO_PAGES = [
    // {url: '/health-insurance/', isStatic: true},
    // {url: '/car-insurance/', isStatic: false},
    // {url: '/bank-accounts/', isStatic: false},
    // {url: '/car-insurance/articles/what-is-the-cost-of-car-insurance-in-dubai/', isStatic: false},
    // {url: '/non-gcc-vehicles-affect-car-insurance-premium-ciart/', isStatic: false},
    // {url: '/how-to-check-car-insurance-status-online-for-your-policy-ciart/', isStatic: false},
    // {url: '/how-to-renew-your-car-insurance-policy-ciart/', isStatic: false},
    // {url: '/credit-cards/', isStatic: false},
    // {url: '/personal-loans/', isStatic: false}

]
export const MonthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const MonthNamesShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const JOURNEY_SOURCES = {
    EXITINTENT: 'exitintent',
    CALCULATOR: {
        GOAL_CALCULATOR: 'GoalCalculator',
        GROWTH_CALCULATOR: 'GrowthCalculator',
        BMI_CALCULATOR: 'BmiCalculator',
        CALORIE_CALCULATOR: 'CalorieCalculator',
        SIP_CALCULATOR: 'SipCalculator',
        TERM_CALCULATOR: "TermCalculator",
        GRATUITY_CALCULATOR: "GratuityCalculator",
        1: 'CarCalculator', // CAR_CALCULATOR
        3: 'HealthCalculator',// HEALTH_CALCULATOR
        8: 'PersonalLoansCalculator', // PERSONAL_LOANS_CALCULATOR
        11: 'CarLoansCalculator', //CAR_LOANS_CALCULATOR
        18: 'InternationalMortgagesLoans' // INTERNATIONAL_MORTRAGES_LOANS_CALCULATOR
    },
    VIEW_PLANS: 'ViewPlans',
    FOOTER_POPUP: 'FooterPopup',
    DOORWAY: 'Doorway',
    ACCORDIAN_SEE_MORE: 'Accordion_SeeMore'
}

export const JOURNEY_SOURCE = "journeySource";
export const STORAGE_CHANGE = "storageChange";

export const BusinessInsuranceProducts = [13, 33, 34, 35, 37, 38, 42]


export const RelativePath = {   //alias-path associated with productId
    "1": "car-insurance",
    "2": "travel-insurance",
    "3": "health-insurance",
    "4": "investment-plans",
    "5": "term-insurance",
    "7": "credit-cards",
    "8": "personal-loans",
    "10": "mortgage-loan",
    "11": "car-loans",
    "12": "bank-accounts",
    "13": "business-insurance",
    "18": "mortgage-loan",
    "31": "credit-score",
    "56": "critical-illness",
    "14": "home-insurance"
}

export const HEALTH_INDEXED_FILTER_PAGES = [
    `/health-insurance/filter/health-insurance+150-thousands-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+250-thousands-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+500-thousands-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+1-millions-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+3-millions-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+5-millions-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+7.5-millions-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+10-millions-aed-sum-insured+in-dubai/`,
    `/health-insurance/filter/health-insurance+15-millions-aed-sum-insured+in-dubai/`,
];

export const HEALTH_HYDRATE_PAGES = [
    "/top-10-health-insurance-companies-in-uae-hiart/",
    "/health-insurance/medical-insurance/",
    "/how-to-check-medical-insurance-status-with-emirates-id-hiart/",
    "/how-to-check-the-status-of-your-health-insurance-online-hiart/",
    "/senior-citizen-health-insurance-hic/",
    "/health-insurance/articles/golden-visa-health-insurance/",
    "/network-hospitals/orient-insurance-hospital-list-dubai/",
    "/family-health-insurance-hic/",
    "/5-best-health-insurance-plans-in-uae-hiart/",
    "/health-insurance-for-kids-hiart/",
    "/orient-health-insurance-hipvd/",
    "/health-insurance/articles/maternity-insurance-in-uae/",
]


/**
 * useCase : Dynamic InterLink
 * info : KEYWORD_TO_LINK
 * TODO : @Ankit , ACTION : [] Move to config collection
 */

export const KEYWORD_TO_LINK = {
    [CountryProductIds.BANK_ACCOUNTS]: [ // Bank-accounts
        {
            isActive: true,
            keyWords: [
                "aecb credit score",
                "credit Score",
                "credit score in uae",
                "credit score uae",
                "uae credit score",
                "credit scores",
                "credit score check",
                "aecb score",
                "aecb credit score check",
                "credit score check free",
                "aecb score check",
                "aecb credit score free",
            ],
            linkUrl: "credit-score",
        },
        {
            isActive: true,
            keyWords: [
                "best cash back credit card",
                "best cash back card in uae",
                "best cashback credit card in uae",
                "cashback credit card uae",
                "best cashback card uae",
                "cash back credit card uae",
                "cash back card uae",
                "cashback credit card",
                "best cash back credit card in uae",
            ],
            linkUrl: "top-5-cashback-credit-cards-in-the-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "fab credit card",
                "fab bank credit card",
            ],
            linkUrl: "fab-credit-cards-bcc"
        },
        {
            isActive: true,
            keyWords: [
                "good credit score",
                "what is a good aecb credit score",
                "credit score range",
            ],
            linkUrl: "credit-score/articles/what-is-a-good-credit-score-in-uae",
        },
        {
            isActive: true,
            keyWords: [
                "al etihad credit bureau",
                "etihad credit bureau",
                "etihad bureau",
                "aecb credit report",
                "etihad credit bureau score",
                "etihad bureau score",
                "aecb report online",
                "aecb credit report online",
                "aecb credit report",
            ],
            linkUrl: "credit-score/articles/al-etihad-credit-bureau-report"
        },
        {
            isActive: true,
            keyWords: [
                "credit card",
                "credit card in uae",
            ],
            linkUrl: "credit-cards",
        },
        {
            isActive: true,
            keyWords: [
                "best credit card in uae",
                "best credit card in dubai",
                "top credit cards in uae",
                "best credit cards in uae",
                "best credit card uae",
                "best credit card dubai",
            ],
            linkUrl: "best-credit-card-in-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "emirates nbd credit card",
                "nbd credit card",
                "emirates bank credit card",
                "emirates nbd cards",
                "emirates nbd credit cards",
                "enbd credit card",
                "enbd credit cards",],
            linkUrl: "emirates-nbd-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: [
                "adcb credit card",
                "adcb bank credit card",
                "adcb cards",
                "adcb credit card apply"
            ],
            linkUrl: "adcb-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["personal loan", "personal loan in uae", "personal loans"],
            linkUrl: "personal-loans",
        },
        {
            isActive: true,
            keyWords: ["adcb personal loan"],
            linkUrl: "adcb-personal-loan-bpl",
        },
    ],
    [CountryProductIds.CREDIT_CARDS]: [ // Credit-Card
        {
            isActive: true,
            keyWords: ["aecb credit score",
                "credit Score",
                "credit score in uae",
                "credit score uae",
                "uae credit score",
                "credit scores",
                "credit score check",
                "aecb score",
                "aecb credit score check",
                "credit score check free",
                "aecb score check",
                "aecb credit score free",
            ],
            linkUrl: "credit-score",
        },
        {
            isActive: true,
            keyWords: [
                "best cash back credit card",
                "best cash back card in uae",
                "best cashback credit card in uae",
                "cashback credit card uae",
                "best cashback card uae",
                "cash back credit card uae",
                "cash back card uae",
                "cashback credit card",
                "best cash back credit card in uae",
            ],
            linkUrl: "top-5-cashback-credit-cards-in-the-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "fab credit card",
                "fab bank credit card",
            ],
            linkUrl: "fab-credit-cards-bcc"
        },
        {
            isActive: true,
            keyWords: [
                "good credit score",
                "what is a good aecb credit score",
                "credit score range",
            ],
            linkUrl: "credit-score/articles/what-is-a-good-credit-score-in-uae",
        },
        {
            isActive: true,
            keyWords: [
                "al etihad credit bureau",
                "etihad credit bureau",
                "etihad bureau",
                "aecb credit report",
                "etihad credit bureau score",
                "etihad bureau score",
                "aecb report online",
                "aecb credit report online",
                "aecb credit report",
            ],
            linkUrl: "credit-score/articles/al-etihad-credit-bureau-report"
        },
        {
            isActive: true,
            keyWords: [
                "credit card",
                "credit card in uae",
            ],
            linkUrl: "credit-cards",
        },
        {
            isActive: true,
            keyWords: [
                "best credit card in uae",
                "best credit card in dubai",
                "top credit cards in uae",
                "best credit cards in uae",
                "best credit card uae",
                "best credit card dubai",
            ],
            linkUrl: "best-credit-card-in-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "emirates nbd credit card",
                "nbd credit card",
                "emirates bank credit card",
                "emirates nbd cards",
                "emirates nbd credit cards",
                "enbd credit card",
                "enbd credit cards",
            ],
            linkUrl: "emirates-nbd-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["adcb credit card",
                "adcb bank credit card",
                "adcb cards",
                "adcb credit card apply"],
            linkUrl: "adcb-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["personal loan", "personal loan in uae", "personal loans"],
            linkUrl: "personal-loans",
        },
        {
            isActive: true,
            keyWords: ["adcb personal loan"],
            linkUrl: "adcb-personal-loan-bpl",
        },
    ],
    [CountryProductIds.CREDIT_SCORE]: [ // Credit Score
        {
            isActive: true,
            keyWords: ["aecb credit score",
                "credit Score",
                "credit score in uae",
                "credit score uae",
                "uae credit score",
                "credit scores",
                "credit score check",
                "aecb score",
                "aecb credit score check",
                "credit score check free",
                "aecb score check",
                "aecb credit score free",
            ],
            linkUrl: "credit-score",
        },
        {
            isActive: true,
            keyWords: [
                "best cash back credit card",
                "best cash back card in uae",
                "best cashback credit card in uae",
                "cashback credit card uae",
                "best cashback card uae",
                "cash back credit card uae",
                "cash back card uae",
                "cashback credit card",
                "best cash back credit card in uae",
            ],
            linkUrl: "top-5-cashback-credit-cards-in-the-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "fab credit card",
                "fab bank credit card",
            ],
            linkUrl: "fab-credit-cards-bcc"
        },
        {
            isActive: true,
            keyWords: [
                "good credit score",
                "what is a good aecb credit score",
                "credit score range",
            ],
            linkUrl: "credit-score/articles/what-is-a-good-credit-score-in-uae",
        },
        {
            isActive: true,
            keyWords: [
                "al etihad credit bureau",
                "etihad credit bureau",
                "etihad bureau",
                "aecb credit report",
                "etihad credit bureau score",
                "etihad bureau score",
                "aecb report online",
                "aecb credit report online",
                "aecb credit report",
            ],
            linkUrl: "credit-score/articles/al-etihad-credit-bureau-report"
        },
        {
            isActive: true,
            keyWords: [
                "credit card",
                "credit card in uae",
            ],
            linkUrl: "credit-cards",
        },
        {
            isActive: true,
            keyWords: ["best credit card in uae",
                "best credit card in dubai",
                "top credit cards in uae",
                "best credit cards in uae",
                "best credit card uae",
                "best credit card dubai",],
            linkUrl: "best-credit-card-in-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "emirates nbd credit card",
                "nbd credit card",
                "emirates bank credit card",
                "emirates nbd cards",
                "emirates nbd credit cards",
                "enbd credit card",
                "enbd credit cards",],
            linkUrl: "emirates-nbd-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["adcb credit card", "adcb bank credit card",
                "adcb cards",
                "adcb credit card apply"],
            linkUrl: "adcb-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["personal loan", "personal loan in uae", "personal loans"],
            linkUrl: "personal-loans",
        },
        {
            isActive: true,
            keyWords: ["adcb personal loan"],
            linkUrl: "adcb-personal-loan-bpl",
        },
    ],
    [CountryProductIds.PERSONAL_LOANS]: [ // Personal Loan
        {
            isActive: true,
            keyWords: ["aecb credit score",
                "credit Score",
                "credit score in uae",
                "credit score uae",
                "uae credit score",
                "credit scores",
                "credit score check",
                "aecb score",
                "aecb credit score check",
                "credit score check free",
                "aecb score check",
                "aecb credit score free",
            ],
            linkUrl: "credit-score",
        },
        {
            isActive: true,
            keyWords: [
                "best cash back credit card",
                "best cash back card in uae",
                "best cashback credit card in uae",
                "cashback credit card uae",
                "best cashback card uae",
                "cash back credit card uae",
                "cash back card uae",
                "cashback credit card",
                "best cash back credit card in uae",
            ],
            linkUrl: "top-5-cashback-credit-cards-in-the-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "fab credit card",
                "fab bank credit card",
            ],
            linkUrl: "fab-credit-cards-bcc"
        },
        {
            isActive: true,
            keyWords: [
                "good credit score",
                "what is a good aecb credit score",
                "credit score range",
            ],
            linkUrl: "credit-score/articles/what-is-a-good-credit-score-in-uae",
        },
        {
            isActive: true,
            keyWords: [
                "al etihad credit bureau",
                "etihad credit bureau",
                "etihad bureau",
                "aecb credit report",
                "etihad credit bureau score",
                "etihad bureau score",
                "aecb report online",
                "aecb credit report online",
                "aecb credit report",
            ],
            linkUrl: "credit-score/articles/al-etihad-credit-bureau-report"
        },
        {
            isActive: true,
            keyWords: [
                "credit card",
                "credit card in uae",
            ],
            linkUrl: "credit-cards",
        },
        {
            isActive: true,
            keyWords: ["best credit card in uae",
                "best credit card in dubai",
                "top credit cards in uae",
                "best credit cards in uae",
                "best credit card uae",
                "best credit card dubai",],
            linkUrl: "best-credit-card-in-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "emirates nbd credit card",
                "nbd credit card",
                "emirates bank credit card",
                "emirates nbd cards",
                "emirates nbd credit cards",
                "enbd credit card",
                "enbd credit cards",],
            linkUrl: "emirates-nbd-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["adcb credit card", "adcb bank credit card",
                "adcb cards",
                "adcb credit card apply"],
            linkUrl: "adcb-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["personal loan", "personal loan in uae", "personal loans"],
            linkUrl: "personal-loans",
        },
        {
            isActive: true,
            keyWords: ["adcb personal loan"],
            linkUrl: "adcb-personal-loan-bpl",
        },
    ],
    [CountryProductIds.INTERNATIONAL_MORTRAGES_LOANS]: [ // Mortgage Loan
        {
            isActive: true,
            keyWords: ["aecb credit score",
                "credit Score",
                "credit score in uae",
                "credit score uae",
                "uae credit score",
                "credit scores",
                "credit score check",
                "aecb score",
                "aecb credit score check",
                "credit score check free",
                "aecb score check",
                "aecb credit score free",
            ],
            linkUrl: "credit-score",
        },
        {
            isActive: true,
            keyWords: [
                "best cash back credit card",
                "best cash back card in uae",
                "best cashback credit card in uae",
                "cashback credit card uae",
                "best cashback card uae",
                "cash back credit card uae",
                "cash back card uae",
                "cashback credit card",
                "best cash back credit card in uae",
            ],
            linkUrl: "top-5-cashback-credit-cards-in-the-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "fab credit card",
                "fab bank credit card",
            ],
            linkUrl: "fab-credit-cards-bcc"
        },
        {
            isActive: true,
            keyWords: [
                "good credit score",
                "what is a good aecb credit score",
                "credit score range",
            ],
            linkUrl: "credit-score/articles/what-is-a-good-credit-score-in-uae",
        },
        {
            isActive: true,
            keyWords: [
                "al etihad credit bureau",
                "etihad credit bureau",
                "etihad bureau",
                "aecb credit report",
                "etihad credit bureau score",
                "etihad bureau score",
                "aecb report online",
                "aecb credit report online",
                "aecb credit report",
            ],
            linkUrl: "credit-score/articles/al-etihad-credit-bureau-report"
        },
        {
            isActive: true,
            keyWords: [
                "credit card",
                "credit card in uae",
            ],
            linkUrl: "credit-cards",
        },
        {
            isActive: true,
            keyWords: ["best credit card in uae", "best credit card in dubai",
                "top credit cards in uae",
                "best credit cards in uae",
                "best credit card uae",
                "best credit card dubai",],
            linkUrl: "best-credit-card-in-uae-ccart",
        },
        {
            isActive: true,
            keyWords: ["emirates nbd credit card",
                "nbd credit card",
                "emirates bank credit card",
                "emirates nbd cards",
                "emirates nbd credit cards",
                "enbd credit card",
                "enbd credit cards",],
            linkUrl: "emirates-nbd-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["adcb credit card", "adcb bank credit card",
                "adcb cards",
                "adcb credit card apply"],
            linkUrl: "adcb-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["personal loan", "personal loan in uae", "personal loans"],
            linkUrl: "personal-loans",
        },
        {
            isActive: true,
            keyWords: ["adcb personal loan"],
            linkUrl: "adcb-personal-loan-bpl",
        },
    ],
    [CountryProductIds.HOME_LOANS]: [ // Home Loan
        {
            isActive: true,
            keyWords: ["aecb credit score",
                "credit Score",
                "credit score in uae",
                "credit score uae",
                "uae credit score",
                "credit scores",
                "credit score check",
                "aecb score",
                "aecb credit score check",
                "credit score check free",
                "aecb score check",
                "aecb credit score free",
            ],
            linkUrl: "credit-score",
        },
        {
            isActive: true,
            keyWords: [
                "best cash back credit card",
                "best cash back card in uae",
                "best cashback credit card in uae",
                "cashback credit card uae",
                "best cashback card uae",
                "cash back credit card uae",
                "cash back card uae",
                "cashback credit card",
                "best cash back credit card in uae",
            ],
            linkUrl: "top-5-cashback-credit-cards-in-the-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "fab credit card",
                "fab bank credit card",
            ],
            linkUrl: "fab-credit-cards-bcc"
        },
        {
            isActive: true,
            keyWords: [
                "good credit score",
                "what is a good aecb credit score",
                "credit score range",
            ],
            linkUrl: "credit-score/articles/what-is-a-good-credit-score-in-uae",
        },
        {
            isActive: true,
            keyWords: [
                "al etihad credit bureau",
                "etihad credit bureau",
                "etihad bureau",
                "aecb credit report",
                "etihad credit bureau score",
                "etihad bureau score",
                "aecb report online",
                "aecb credit report online",
                "aecb credit report",
            ],
            linkUrl: "credit-score/articles/al-etihad-credit-bureau-report"
        },
        {
            isActive: true,
            keyWords: [
                "credit card",
                "credit card in uae",
            ],
            linkUrl: "credit-cards",
        },
        {
            isActive: true,
            keyWords: ["best credit card in uae", "best credit card in dubai",
                "top credit cards in uae",
                "best credit cards in uae",
                "best credit card uae",
                "best credit card dubai",],
            linkUrl: "best-credit-card-in-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "emirates nbd credit card",
                "nbd credit card",
                "emirates bank credit card",
                "emirates nbd cards",
                "emirates nbd credit cards",
                "enbd credit card",
                "enbd credit cards",
            ],
            linkUrl: "emirates-nbd-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["adcb credit card", "adcb bank credit card",
                "adcb cards",
                "adcb credit card apply"],
            linkUrl: "adcb-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["personal loan", "personal loan in uae", "personal loans"],
            linkUrl: "personal-loans",
        },
        {
            isActive: true,
            keyWords: ["adcb personal loan"],
            linkUrl: "adcb-personal-loan-bpl",
        },
    ],
    [CountryProductIds.CAR_LOANS]: [ // Car Loan
        {
            isActive: true,
            keyWords: ["aecb credit score",
                "credit Score",
                "credit score in uae",
                "credit score uae",
                "uae credit score",
                "credit scores",
                "credit score check",
                "aecb score",
                "aecb credit score check",
                "credit score check free",
                "aecb score check",
                "aecb credit score free",
            ],
            linkUrl: "credit-score",
        },
        {
            isActive: true,
            keyWords: [
                "best cash back credit card",
                "best cash back card in uae",
                "best cashback credit card in uae",
                "cashback credit card uae",
                "best cashback card uae",
                "cash back credit card uae",
                "cash back card uae",
                "cashback credit card",
                "best cash back credit card in uae",
            ],
            linkUrl: "top-5-cashback-credit-cards-in-the-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "fab credit card",
                "fab bank credit card",
            ],
            linkUrl: "fab-credit-cards-bcc"
        },
        {
            isActive: true,
            keyWords: [
                "good credit score",
                "what is a good aecb credit score",
                "credit score range",
            ],
            linkUrl: "credit-score/articles/what-is-a-good-credit-score-in-uae",
        },
        {
            isActive: true,
            keyWords: [
                "al etihad credit bureau",
                "etihad credit bureau",
                "etihad bureau",
                "aecb credit report",
                "etihad credit bureau score",
                "etihad bureau score",
                "aecb report online",
                "aecb credit report online",
                "aecb credit report",
            ],
            linkUrl: "credit-score/articles/al-etihad-credit-bureau-report"
        },
        {
            isActive: true,
            keyWords: [
                "credit card",
                "credit card in uae",
            ],
            linkUrl: "credit-cards",
        },
        {
            isActive: true,
            keyWords: ["best credit card in uae",
                "best credit card in dubai",
                "top credit cards in uae",
                "best credit cards in uae",
                "best credit card uae",
                "best credit card dubai",],
            linkUrl: "best-credit-card-in-uae-ccart",
        },
        {
            isActive: true,
            keyWords: [
                "emirates nbd credit card",
                "nbd credit card",
                "emirates bank credit card",
                "emirates nbd cards",
                "emirates nbd credit cards",
                "enbd credit card",
                "enbd credit cards",
            ],
            linkUrl: "emirates-nbd-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["adcb credit card", "adcb bank credit card",
                "adcb cards",
                "adcb credit card apply"],
            linkUrl: "adcb-credit-cards-bcc",
        },
        {
            isActive: true,
            keyWords: ["personal loan", "personal loan in uae", "personal loans"],
            linkUrl: "personal-loans",
        },
        {
            isActive: true,
            keyWords: ["adcb personal loan"],
            linkUrl: "adcb-personal-loan-bpl",
        },
    ],
    [CountryProductIds.CAR_INSURANCE]: [
        {
            isActive: true,
            keyWords: [
                "car insurance in the uae",
                "car insurance in uae",
                "car insurance in dubai",
                "car insurance dubai",
                "car insurance uae",
                "car insurance quotes",
                "car insurance online",
                "car insurance",
            ],
            linkUrl: "car-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "best car insurance in uae",
                "best car insurance in dubai",
                "car insurance companies in dubai",
                "car insurance companies in uae",
                "best car insurance companies in dubai",
                "best car insurance companies in uae",
            ],
            linkUrl: "car-insurance/articles/top-10-car-insurance-companies-in-dubai",
        },
        {
            isActive: true,
            keyWords: [
                "compare car insurance",
                "compare car insurance online",
                "compare car insurance uae",
                "compare car insurance dubai"
            ],
            linkUrl: "car-insurance/compare-car-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "travel insurance",
                "travel insurance online",
                "buy travel insurance"
            ],
            linkUrl: "travel-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "travel insurance uae",
                "uae travel insurance",
                "travel insurance for uae",
            ],
            linkUrl: "travel-insurance/uae",
        }, {
            isActive: true,
            keyWords: [
                "health insurance",
                "health insurance dubai",
                "health insurance uae",
            ],
            linkUrl: "health-insurance",
        }, {
            isActive: true,
            keyWords: [
                "medical insurance",
                "medical insurance dubai",
            ],
            linkUrl: "health-insurance/medical-insurance",
        },
    ],
    [CountryProductIds.HEALTH_INSURANCE]: [
        {
            isActive: true,
            keyWords: [
                "health insurance",
                "health insurance dubai",
                "health insurance uae",
                "health insurance plans",
                "medical insurance",
                "medical insurance dubai",
            ],
            linkUrl: "health-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "top 10 health insurance companies in uae",
                "best health insurance in uae",
                "health insurance companies in dubai",
                "best health insurance in dubai",
                "best health insurance",
            ],
            linkUrl: "top-10-health-insurance-companies-in-uae-hiart",
        }, {
            isActive: true,
            keyWords: [
                "medical insurance dubai cost",
            ],
            linkUrl: "health-insurance/medical-insurance",
        }, {
            isActive: true,
            keyWords: [
                "car insurance",
                "car insurance dubai",
                "car insurance uae",
            ],
            linkUrl: "car-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "travel insurance",
                "travel insurance online",
                "buy travel insurance"
            ],
            linkUrl: "travel-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "travel insurance uae",
                "uae travel insurance",
                "travel insurance for uae",
            ],
            linkUrl: "travel-insurance/uae",
        },
        {
            isActive: true,
            keyWords: [
                "travel insurance dubai",
                "dubai travel insurance",
            ],
            linkUrl: "travel-insurance/travel-insurance-dubai",
        },
    ],
    [CountryProductIds.TRAVEL_INSURENCE]: [
        {
            isActive: true,
            keyWords: [
                "travel insurance",
                "travel insurance online",
                "buy travel insurance"
            ],
            linkUrl: "travel-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "travel insurance uae",
                "uae travel insurance",
                "travel insurance for uae",
            ],
            linkUrl: "travel-insurance/uae",
        },
        {
            isActive: true,
            keyWords: [
                "travel insurance dubai",
                "dubai travel insurance",
            ],
            linkUrl: "travel-insurance/travel-insurance-dubai",
        },
        {
            isActive: true,
            keyWords: [
                "health insurance",
                "health insurance dubai",
                "health insurance uae",
                "health insurance plans",
            ],
            linkUrl: "health-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "car insurance",
                "car insurance dubai",
                "car insurance uae",
                "car insurance online",
            ],
            linkUrl: "car-insurance",
        },
        {
            isActive: true,
            keyWords: [
                "medical insurance",
                "medical insurance dubai"
            ],
            linkUrl: "health-insurance"
        }
    ]
}

/**
 * useCase : Dynamic InterLink
 * info : InterLink Enabled Product
 * TODO : @Ankit , ACTION : [] Move to config collection
 */

export const INTERNAL_LINK_ENABLED_PRODUCT = [
    CountryProductIds.BANK_ACCOUNTS,
    CountryProductIds.CREDIT_CARDS,
    CountryProductIds.CREDIT_SCORE,
    CountryProductIds.PERSONAL_LOANS,
    CountryProductIds.INTERNATIONAL_MORTRAGES_LOANS,
    CountryProductIds.HOME_LOANS,
    CountryProductIds.CAR_LOANS,
    CountryProductIds.CAR_INSURANCE,
    CountryProductIds.TRAVEL_INSURENCE,
    CountryProductIds.HEALTH_INSURANCE
];


/**
 * useCase : JourneyBanner
 * TODO : @Ankit , ACTION : [] Move to config collection
 * Id field is must.
 */
export const IMAGE_GROUP = {
    [CountryProductIds.HEALTH_INSURANCE]: [
        {
            id: 'sukoon-watania',
            grp: [
                {
                    id: 'sukoon-insruance',
                    imgUrl: "https://static.pbcdn.ae/pbuae/images/sukoon-insruance.png"
                },
                {
                    id: 'watania-takaful',
                    imgUrl: "https://static.pbcdn.ae/pbuae/images/watania-takaful.png"
                },
            ]
        },
        {
            id: 'dubai-orient-takaful',
            grp: [
                {
                    id: 'dubai-insurance',
                    imgUrl: "https://static.pbcdn.ae/pbuae/images/dubai-insurance.png",
                },

                {
                    id: 'orient-takaful',
                    imgUrl: "https://static.pbcdn.ae/pbuae/images/orient-takaful.png",
                }

            ]
        },
        {
            id: 'orient-hayah',
            grp: [
                { id: 'orient', imgUrl: "https://static.pbcdn.ae/pbuae/images/orient.png" },
                { id: 'hayah', imgUrl: "https://static.pbcdn.ae/pbuae/images/hayah.png" }
            ]
        },
        {
            id: 'takful-imarat-cigna',
            grp: [
                { id: 'takfaul-emarat', imgUrl: "https://static.pbcdn.ae/pbuae/images/takful-imarat.png" },
                { id: 'cigna', imgUrl: "https://static.pbcdn.ae/pbuae/images/cigna.png" }
            ]
        },
    ]
}

// add pageType as needed
export const PAGE_TYPE_IDS = {
    BU: 1,
    ARTICLES: 2,
    PROVIDER: 3,
    CATEGORY: 4,
    TYPE: 5,
    CREDIT_CARD_DETAILS_PAGE: 7,
    GARAGE_LIST: 11,
    BANK_ACCOUNT_DETAIL_PAGE: 12,
    CAR_BRANDS: 13,
    ADD_ONS: 15,
    RTA: 16,
    CAR_MODEL: 18,
    CLAIM_FORM: 19,
    NEWS_AND_UPDATE: 24,
    CALCULATOR: 23,
    NETWORK_HOSPITAL: 29,
    PODCAST: 39,
    PLAN_DETAILS: 50,
    CREDIT_CARD_OFFERS: 30,
    DETAILS_PAGE: 33,
    CEO_BLOGS: 53,
    GLOSSARY: 54,
    OFFERS: 37,
    LOCATION_BASED: 34,
    PROVIDER_PLAN: 40,
    BANKWISE_CATEGORY: 8,
    USED_CAR_LOAN_PROVIDER: 32,
    CREDIT_CARD_LOAN: 21,
    SERVICE_CENTER: 52,
    CREDIT_CARD_PIN: 55,
    HEALTH_GUIDE: 51,
    HOSPITAL_PAGE: 57,
    CAR_GARAGE: 58,
    HOME_VISIT: 59,
    VINTAGE_CARS: 60,
}

export const pageTypeNames = {
    1: 'bu',
    2: 'articles',
    3: 'provider',
    4: 'category',
    5: 'type',
    7: 'creditCardDetailsPage',
    12: 'bankAccountDetailPage',
    24: 'newsAndUpdate',
    29: 'networkHospital',
    30: 'creditCardOffers',
    33: 'detailsPage',
    37: 'offers',
    39: 'podcast',
    50: 'plandetails',
    53: 'ceoBlogs',
    54: 'glossary'

}
export const FILTER_PAGE_QUOTES_SORT_BY = 'COVER_DESC';

export const WEBENGAGE_PRODUCTS = [1, 2, 3, 4, 5, 7, 8, 10, 11, 12, 17, 18, 31];

// export const CAR_BU_PAGE_URL = '/car-insurance-full-width-test/';

export const FULL_WIDTH_PAGE_URL = ['/car-insurance-compare-quotes/', '/car-insurance-full-width-test/', '/car-insurance/', '/health-insurance-full-width/', '/bank-accounts/', '/personal-loans/', '/credit-cards/', '/travel-insurance-by-destination/', '/travel-insurance-by-activities/', '/health-insurance-pb-advantage/']

export const SHOW_ADD_TO_COMPARE = ['/car-insurance/articles/top-10-car-insurance-companies-in-dubai/', '/third-party-car-insurance-cic/', '/car-insurance/articles/what-is-the-cost-of-car-insurance-in-dubai/', '/comprehensive-car-insurance-cic/', '/car-insurance/articles/check-car-history-with-chassis-number-in-the-uae/', '/car-insurance/articles/salik-registration-and-activation-in-uae/', '/how-to-check-car-insurance-status-online-for-your-policy-ciart/']

/**
 * Info : Credit-Score-Meter Enabled on below urls
 */
export const HOME_BANKING_PARTNERS = [
    '/emirates-nbd/', '/fab/', '/citibank/', '/standard-chartered-bank/', '/hsbc-bank/', '/rakbank/', '/emirates-islamic-bank/',
    '/deem-bank/', '/commercial-bank-of-dubai/', '/abu-dhabi-islamic-bank/', '/al-hilal-bank-accounts-bac/', '/mashreq-neo-bank/', '/national-bank-of-fujairah/', '/ajman-bank/', '/dubai-islamic-bank/'
];

export const ASYNC_ENQUIRY = [CountryProductIds.CREDIT_SCORE, CountryProductIds.CREDIT_CARDS, CountryProductIds.INTERNATIONAL_MORTRAGES_LOANS, CountryProductIds.HEALTH_INSURANCE]

export const BANNER_TYPE_USED_FOR = {
    SEO_HEALTH_INSURANCE: 9,
    TERM_INSURER: 10,
}

export const whyBuy = {
    "title": "Why choose Policybazaar to buy insurance?",
    "data": [
        {
            "logo": "https://static.pbcdn.ae/pbuae/images/compare-buy-icon.svg",
            "heading": "Compare & Buy",
            "description": "Compare various insurance policies and shortlist the plan that suits your needs."
        },
        {
            "logo": "https://static.pbcdn.ae/pbuae/images/best-price-guaranteed-icon.svg",
            "heading": "Best Price Guaranteed",
            "description": "Buy at the best prices from top-rated insurance companies"
        },
        {
            "logo": "https://static.pbcdn.ae/pbuae/images/expert-advice-icon.svg",
            "heading": "Expert Advice",
            "description": "We offer unbiased guidance to ensure that you choose the right insurance plan."
        },
        {
            "logo": "https://static.pbcdn.ae/pbuae/images/insurers-select-icon.svg",
            "heading": "Top Insurers To Select From",
            "description": "Providing you with a diverse selection of options for the best coverage tailored to your needs."
        }
    ]
};

export const LANGUAGE_OPTIONS = {
    'ENGLISH': 1,
    'ARABIC': 2
}

export const FEATURE_LIMIT = 2


export const DOORWAY_CARD_IMAGE_TYPES = {
    PRIMARY: "primary",
    SECONDARY: "secondary"
}

export const COMPONENT_TYPES = {
    BANNER: 'BANNER',
    INTERNAL_LNK: 'INTERNAL_LNK',
    ARTICLES: 'ARTICLES',
    REVIEWS_AND_RATINGS: 'REVIEWS_AND_RATINGS',
    QUOTE: 'QUOTE',
    TITLE_PARAGRAPH: 'TITLE_PARAGRAPH'
}
// Disbaled Multi Tabs on UserForm_v1
export const MULTI_JOURNEY_FORM = []

export const SLIDER_STEP = 100

export const BUSINESS_INSURANCE_ITEM_ID = {
    LIABILITY: 4
}

export const DARK_MODE_CONDITIONS = {
    [CountryProductIds.CAR_INSURANCE]: {
        urls: [],
        enabledForPageTypes: [PAGE_TYPE_IDS.BU,
        PAGE_TYPE_IDS.PROVIDER_PLAN,
        PAGE_TYPE_IDS.CALCULATOR,
        PAGE_TYPE_IDS.CAR_MODEL,
        PAGE_TYPE_IDS.CAR_BRANDS,
        PAGE_TYPE_IDS.GARAGE_LIST,
        PAGE_TYPE_IDS.SERVICE_CENTER],
        enabledForJourneyTypes: [6, 14, 10],
        urlToExclude: ['/car-insurance/',
            '/ar-ae/car-insurance/'],
        enableForMarketingOnly: false
    },
    [CountryProductIds.TERM_INSURANCE]: {
        urls: [],
        enabledForPageTypes: [PAGE_TYPE_IDS.BU],
        enabledForJourneyTypes: [3, 6, 7],
        urlToExclude: [],
        enableForMarketingOnly: true
    },
    [CountryProductIds.INVESTMENT]: {
        urls: [],
        enabledForPageTypes: [PAGE_TYPE_IDS.BU],
        enabledForJourneyTypes: [3, 6, 7],
        urlToExclude: [],
        enableForMarketingOnly: true
    },
    [CountryProductIds.CRITICAL_ILLNESS]: {
        urls: [],
        enabledForPageTypes: [PAGE_TYPE_IDS.BU],
        enabledForJourneyTypes: [2, 3],
        urlToExclude: [],
        enableForMarketingOnly: true
    }
}

// export const QuotesFetchProductPageTypeMap = {
//     [CountryProductIds.HEALTH_INSURANCE]: [PAGE_TYPE_IDS.PROVIDER, PAGE_TYPE_IDS.CATEGORY]
// }

export const CAR_MARKETING_V2_PAGE_URL = "/car-insurance/buy-insurance/v2/"
export const HEALTH_MARKETING_V2_PAGE_URL = "/health-insurance/buy-insurance/v2/"

export const showFullWidthProviderLinksMap = {
    [CountryProductIds.HEALTH_INSURANCE]: [PAGE_TYPE_IDS.ARTICLES, PAGE_TYPE_IDS.NETWORK_HOSPITAL],
    [CountryProductIds.PERSONAL_LOANS]: [PAGE_TYPE_IDS.PROVIDER, PAGE_TYPE_IDS.CATEGORY, PAGE_TYPE_IDS.TYPE, PAGE_TYPE_IDS.BANKWISE_CATEGORY],
    [CountryProductIds.CAR_LOANS]: [PAGE_TYPE_IDS.CAR_BRANDS, PAGE_TYPE_IDS.CAR_MODEL, PAGE_TYPE_IDS.CATEGORY, PAGE_TYPE_IDS.PROVIDER, PAGE_TYPE_IDS.TYPE, PAGE_TYPE_IDS.USED_CAR_LOAN_PROVIDER]
}

export const SHOW_FULL_WIDTH_PROVIDER_LINKS_FOR_ALL_PAGE_TYPES = [CountryProductIds.TRAVEL_INSURENCE];


export const ENGLISH_LANGUAGE_ID = 1; // English

/**
 * @todo : Move to DB
 */
export const LANGUAGES = [
    {
        label: "English",
        value: 1,
        "prefix": "en-ae",
        endonym: "English",
    },
    {
        label: "Arabic",
        value: 2,
        prefix: "ar-ae",
        endonym: "اَلْعَرَبِيَّةُ",
    },
    {
        label: "Hindi",
        value: 3,
        prefix: "hi-ae",
        endonym: "हिन्दी",
    },
    {
        label: "Malayalam",
        value: 4,
        prefix: "ml-ae",
        endonym: "മലയാളം",
    },
];


export const BROKER_NAME = "Policybazaar Middle East Insurance Brokers"

export const SESSION_EXPIRE_THRESHOLD_MILLIS = 5 * 60 * 1000;
export const SESSION_EXPIRE_THRESHOLD_SEC = 5 * 60;
export const PUBLIC_FOLDER = "public";
export const PB_CACHE = "pb-cache";
export const PB_CACHE_STORED = "stored";
export const PB_CACHE_HIT = "hit";
export const PB_CACHE_MISS = "miss";
export const PB_CACHE_DISABLED = "disabled";
export const X_ORIGINAL_URL = "x-original-url";
export const SOURCE_ID = {
    PB_UAE_MOBILE: 1,
    PB_UAE_DESKTOP: 2,
};
export const HTTP_STATUS = {
    // Success responses
    OK: 200,
    CREATED: 201,
    ACCEPTED: 202,

    // Redirection messages
    MULTIPLE_CHOICES: 300,
    MOVED_PERMANENTLY: 301,
    FOUND: 302,
    SEE_OTHER: 303,
    NOT_MODIFIED: 304,
    TEMPORARY_REDIRECT: 307,
    PERMANENT_REDIRECT: 308,

    // Client error responses
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    PAYMENT_REQUIRED: 402,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    METHOD_NOT_ALLOWED: 405,
    NOT_ACCEPTABLE: 406,
    PROXY_AUTHENTICATION_REQUIRED: 407,
    REQUEST_TIMEOUT: 408,
    PAYLOAD_TOO_LARGE: 413,
    URI_TOO_LONG: 414,
    UNSUPPORTED_MEDIA_TYPE: 415,
    TOO_MANY_REQUESTS: 429,
    REQUEST_HEADER_FIELDS_TOO_LARGE: 431,

    // Server error responses
    INTERNAL_SERVER_ERROR: 500,
    NOT_IMPLEMENTED: 501,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503,
    GATEWAY_TIMEOUT: 504,
};

export const ERROR_LOG_KEYS = {
    ERROR_INFO: "errorInfo",
    TIMESTAMP: "timestamp",
    STATUS_CODE: "statusCode",
    MESSAGE: "message",
    REQUEST_URL: "requestUrl",
    REQ_HEADERS: "reqHeaders",
    RES_HEADERS: "resHeaders",
    USER_AGENT: "userAgent",
    METHOD: "method",
    CLIENT_IP: "clientIp",
    STACK_TRACE: "stackTrace",
    ERROR_TYPE: "errorType",
    REQ_DATA: "requestData",
    RES_DATA: "responseData",
    START_TIME: "startTime",
    END_TIME: "endTime",
    DURATION: "duration",
    REDIS_KEY: "redisKey",
    IS_INTERNAL_IP: "isInternalIp",
    PB_CACHE: "pbCache",
};

export const DISABLE_RECENT_SEARCHES = ['/life-savings/referral/','/health-insurance/buy-insurance/referral/','/car-insurance/buy-insurance/referral/','/pb-loyalty/']

export const DISABLE_RECENT_SEARCH_RULES = [
    { path: '/life-savings/referral/' },
    { path: '/health-insurance/buy-insurance/referral/' },
    { path: '/car-insurance/buy-insurance/referral/' },
    { path: '/pb-loyalty/' },
    {
        path: '/term-insurance/buy-insurance/',
        queryParams: {
            journeyType: '9',
            utm_source: 'partnerships',
            utm_medium: 'mortgage_aggregator',
            utm_campaign: 'mortgage_finder',
        },
    },
];

export const RETRY_ON_CLIENT = {
    USER_FORM: 'userForm',
    HEADER_LOGO: 'headerLogo',
}

export const REVIEW_ENABLED_PRODUCTS = [
    CountryProductIds.CAR_INSURANCE,
    CountryProductIds.TRAVEL_INSURENCE,
    CountryProductIds.HEALTH_INSURANCE,
    CountryProductIds.INVESTMENT,
    CountryProductIds.TERM_INSURANCE,
    CountryProductIds.CREDIT_CARDS,
    CountryProductIds.PERSONAL_LOANS,
    CountryProductIds.HOME_LOANS,
    CountryProductIds.CAR_LOANS,
    CountryProductIds.BANK_ACCOUNTS,
    CountryProductIds.SME_INSURANCE,
    CountryProductIds.HOME_INSURANCE,
    CountryProductIds.CREDIT_SCORE,
    CountryProductIds.INTERNATIONAL_MORTRAGES_LOANS,
    CountryProductIds.MARINE_INSURANCE,
    CountryProductIds.CRITICAL_ILLNESS,
    CountryProductIds.GROUP_HEALTH,
    CountryProductIds.GROUP_LIFE,
    CountryProductIds.YACHT_INSURANCE,
    CountryProductIds.FIRE_ALLIED_PERILS,
    CountryProductIds.BUSINESS_INTERRUPTION_INSURANCE,
    CountryProductIds.D_AND_O,
    CountryProductIds.MEDICAL_MALPRACTICE,
    CountryProductIds.COMMERCIAL_GENERAL_LIABILITY,
    CountryProductIds.CYBER_RISK_INSURANCE,
    CountryProductIds.WORKMEN_COMPENSATION,
    CountryProductIds.PROFESSIONAL_INDEMNITY,
    CountryProductIds.COMMERCIAL_CRIME_INSURANCE,
    CountryProductIds.PRODUCT_LIABILITY,
    CountryProductIds.PUBLIC_LIABILITY,
    CountryProductIds.CONSTRUCTION_ALL_RISK,
    CountryProductIds.ERECTION_ALL_RISK,
    CountryProductIds.MACHINERY_BREAKDOWN,
    CountryProductIds.CONTRACTORS_PLANT_MACHINERY,
    CountryProductIds.EVENT_INSURANCE,
    CountryProductIds.MOTOR_FLEET_INSURANCE,
    CountryProductIds.TRADE_CREDIT_INSURANCE,
]

export const ARTICLE_ENABLED_PRODUCTS = [
    CountryProductIds.CAR_INSURANCE,
    CountryProductIds.TRAVEL_INSURENCE,
    CountryProductIds.HEALTH_INSURANCE,
    CountryProductIds.INVESTMENT,
    CountryProductIds.TERM_INSURANCE,
    CountryProductIds.CREDIT_CARDS,
    CountryProductIds.PERSONAL_LOANS,
    CountryProductIds.HOME_LOANS,
    CountryProductIds.CAR_LOANS,
    CountryProductIds.BANK_ACCOUNTS,
    CountryProductIds.SME_INSURANCE,
    CountryProductIds.HOME_INSURANCE,
    CountryProductIds.CREDIT_SCORE,
    CountryProductIds.INTERNATIONAL_MORTRAGES_LOANS,
    CountryProductIds.MARINE_INSURANCE,
    CountryProductIds.CRITICAL_ILLNESS,
    CountryProductIds.GROUP_HEALTH,
    CountryProductIds.GROUP_LIFE,
    CountryProductIds.YACHT_INSURANCE,
    CountryProductIds.FIRE_ALLIED_PERILS,
    CountryProductIds.BUSINESS_INTERRUPTION_INSURANCE,
    CountryProductIds.D_AND_O,
    CountryProductIds.MEDICAL_MALPRACTICE,
    CountryProductIds.COMMERCIAL_GENERAL_LIABILITY,
    CountryProductIds.CYBER_RISK_INSURANCE,
    CountryProductIds.WORKMEN_COMPENSATION,
    CountryProductIds.PROFESSIONAL_INDEMNITY,
    CountryProductIds.COMMERCIAL_CRIME_INSURANCE,
    CountryProductIds.PRODUCT_LIABILITY,
    CountryProductIds.PUBLIC_LIABILITY,
    CountryProductIds.CONSTRUCTION_ALL_RISK,
    CountryProductIds.ERECTION_ALL_RISK,
    CountryProductIds.MACHINERY_BREAKDOWN,
    CountryProductIds.CONTRACTORS_PLANT_MACHINERY,
    CountryProductIds.EVENT_INSURANCE,
    CountryProductIds.MOTOR_FLEET_INSURANCE,
    CountryProductIds.TRADE_CREDIT_INSURANCE,
]


export const CUSTOMER_CALLBACK_TOGGLE_PRODUCTS = {
    "term": CountryProductIds.TERM_INSURANCE,
    "investment": CountryProductIds.INVESTMENT,
}

export const PODCAST_SOCIAL_PLATFORM = {
    X: 'x',
    FACEBOOK: 'facebook',
    LINKED_IN: 'linkedin'
}

export const PODCAST_SHARE_SOCIAL_LINKS = [
    {
        key: PODCAST_SOCIAL_PLATFORM.X,
        url: {
            description: "Have you listened to The Policy Project yet? Check it out here:"
        },
        icon: "https://cdn.policybazaar.ae/pbuae/images/share-iocn.svg",
        title: "Share on X",
    },
    {
        key: PODCAST_SOCIAL_PLATFORM.FACEBOOK,
        url: {},
        icon: "https://cdn.policybazaar.ae/pbuae/images/facebook-icon.svg",
        title: "Share on Facebook",
    },
    {
        key: PODCAST_SOCIAL_PLATFORM.LINKED_IN,
        url: {
            description: "Have you checked out The Policy Project yet? Listen here:",
            source: "policybazaar.ae"
        },
        icon: "https://cdn.policybazaar.ae/pbuae/images/linkedin-icon.svg",
        title: "Share on LinkedIn",
    },
]

export const PODCAST_SUBSCRIBE_PLATFORMS = [
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/apple-icon.svg",
        url: "https://podcasts.apple.com/us/podcast/the-policy-project/id1687634977",
        title: "Apple Podcasts"
    },
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/spotify-icon.svg",
        url: "https://open.spotify.com/show/121BzW6caW0MhSerHYGAqV",
        title: "Spotify"
    },
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/pandora-icon.svg",
        url: "https://www.pandora.com/podcast/the-policy-project/PC:1001069040",
        title: "Pandora",
    },
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/amazon-music-icon.svg",
        url: "https://q4k0kx5j.r.us-east-1.awstrack.me/L0/https:%2F%2Fmusic.amazon.com%2Fpodcasts%2Fff316650-e77d-4916-b5cc-e0eb85c178de/1/010001880f4dd54d-6b2b59a2-4c6b-494e-9f43-12500b8fc221-000000/NjMLpotekSLAaOwqZ5ddA3Jp4Ac=321",
        title: "Amazon Music and Audible",
    },
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/deezer-icon.png",
        url: "https://deezer.com/show/6056287",
        title: "Deezer"
    },
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/pocketcast-icon.svg",
        url: "https://pca.st/pxt7rspz",
        title: "Pocketcast"
    },
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/playerfm-icon.svg",
        url: "https://player.fm/series/the-policy-project-3475403",
        title: "PlayerFM",
    },
    {
        img: "https://cdn.policybazaar.ae/pbuae/images/simplecast.svg",
        url: "https://feeds.simplecast.com/rW7N8jSD",
        title: "RSS Link",
    },
]

export const PRODUCT_SUB_TYPE_IDS = {
    FUNDS: 407,
    SIP: 406,
    INVESTMENT_CALCULATOR: 408,
    LIFE_INSURANCE: 500,
    CRITICAL_ILLNESS: 501,
}

export const REFERRAL_DOC_LINK = 'https://cdn.policybazaar.ae/tnc/motor/Car_Health_Customer_Referral_Program_tnc280125.pdf'

export const DISABLE_FOOTER_POPUP = {

}

export const MULTI_TAB_CAROUSEL_CONTENT_TYPE = {
    LIST: "list",
    CAROUSEL: "carousel",
}

export const PAGE_URLS = {
    DOMESTIC_WORKER: "health-insurance-domestic-worker-health-insurance"
}

export const TNC_DOC_LINK = 'https://cdn.policybazaar.ae/tnc/others/PBAdvantageTnc190325.pdf'

export const allowedScriptDomains = [
    "*.policybazaar.ae",
    "*.googletagmanager.com",
    "*.google-analytics.com",
    "*.doubleclick.net",
    "*.in.webengage.com",
    "*.taboola.com",
    "*.outbrain.com",
    "*.bing.com",
    "*.tiktok.com",
    "*.facebook.net",
    "*.facebook.com",
];


export const ENABLE_JOURNEY_TABS = {
    [CountryProductIds.TERM_INSURANCE]: {
        enableForAll: false,
        productSubTypeIds: [PRODUCT_SUB_TYPE_IDS.LIFE_INSURANCE],
        tabs: [
            {
                countryProductId: CountryProductIds.TERM_INSURANCE,
                label: "Term Insurance",
                className: "button-item-1"
            },
            {
                countryProductId: CountryProductIds.INVESTMENT,
                label: "Investment Plans",
                className: "button-item-2"
            }
        ],
        urls: ["term-insurance/buy-insurance/exp1"]
    }
}
export const WHATSAPP_MESSAGE = {
    marketing: "Hi, I need guidance to pick the right plan.",
    seo: "Hi, I need expert advice on choosing the best plan.",
    homepage: "Hi, I need to consult an expert to select the plan/ option best suited for my requirement."
}

export const PLACEHOLDER = {
    SCHEMA_RATING_VALUE: "{{RATING_VALUE}}",
    SCHEMA_REVIEW_COUNT: "{{REVIEW_COUNT}}",
    NON_CRITICAL_CSS: "{{NON-CRITICAL-CSS}}",
    CRITICAL_CSS: "{{CRITICAL-CSS}}",
    DYNAMIC_PROPS: "{{DYNAMIC_PROPS}}"
}

export const CONTACT_NUMBER = 800800001

export const ENABLE_POPUP_ON = [CountryProductIds.CAR_INSURANCE]
export const POPUP_TIME = {
    start: { // 7pm - 9:30pm
        hours: 19,
        minutes: 0
    },
    end: {
        hours: 21,
        minutes: 30
    }
}

export const GTM_ID = "GTM-K7ZRWH6"
export const CLAIM_CONTACT_NO = 800800001
export const CLAIM_WHATSAPP_NO = +971561454543
export const CLAIM_EMAIL_ID = 'motorclaims@policybazaar.ae'

// TODO: Move this to config collection
export const ARTICLES_LISTING_PAGE_MAPPING = [
    {
        productId: 1,
        articleUrl: 'car-insurance/articles/',
        buPageUrl: 'car-insurance/'
    },
    {
        productId: 2,
        articleUrl: 'travel-insurance/articles/',
        buPageUrl: 'travel-insurance/'
    },
    {
        productId: 3,
        articleUrl: 'health-insurance/articles/',
        buPageUrl: 'health-insurance/'
    },
    {
        productId: 4,
        articleUrl: 'investment-plans/articles/',
        buPageUrl: 'investment-plans/'
    },
    {
        productId: 5,
        articleUrl: 'term-insurance/articles/',
        buPageUrl: 'term-insurance/'
    },
    {
        productId: 6,
        articleUrl: 'bike-insurance/articles/',
        buPageUrl: 'bike-insurance/'
    },
    {
        productId: 7,
        articleUrl: 'credit-cards/articles/',
        buPageUrl: 'credit-cards/'
    },
    {
        productId: 8,
        articleUrl: 'personal-loans/articles/',
        buPageUrl: 'personal-loans/'
    },
    {
        productId: 10,
        articleUrl: 'home-loans/articles/',
        buPageUrl: 'mortgage-loan/'
    },
    {
        productId: 11,
        articleUrl: 'car-loans/articles/',
        buPageUrl: 'car-loans/'
    },
    {
        productId: 12,
        articleUrl: 'bank-accounts/articles/',
        buPageUrl: 'bank-accounts/'
    },
    {
        productId: 13,
        articleUrl: 'sme-insurance/articles/',
        buPageUrl: 'sme-insurance/'
    },
    {
        productId: 14,
        articleUrl: 'home-insurance/articles/',
        buPageUrl: 'home-insurance/'
    },
    { productId: 17, articleUrl: 'news-and-update', buPageUrl: '' },
    {
        productId: 18,
        articleUrl: 'mortgage-loan/articles/',
        buPageUrl: ''
    },
    {
        productId: 22,
        articleUrl: 'group-health-insurance/articles/',
        buPageUrl: 'group-health-insurance/'
    },
    {
        productId: 29,
        articleUrl: 'fleet-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 31,
        articleUrl: 'credit-score/articles/',
        buPageUrl: 'credit-score/'
    },
    {
        productId: 33,
        articleUrl: 'directors-officers-liability-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 34,
        articleUrl: 'medical-malpractice-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 35,
        articleUrl: 'commercial-general-liability-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 36,
        articleUrl: 'product-liability-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 37,
        articleUrl: 'professional-indemnity/articles/',
        buPageUrl: ''
    },
    {
        productId: 38,
        articleUrl: 'commercial-crime-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 39,
        articleUrl: 'public-liability-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 40,
        articleUrl: 'cyber-risk-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 41,
        articleUrl: 'workers-compensation-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 42,
        articleUrl: 'contractor-all-risk-policy/articles/',
        buPageUrl: ''
    },
    {
        productId: 43,
        articleUrl: 'erection-all-risks-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 44,
        articleUrl: 'machinery-breakdown-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 45,
        articleUrl: 'contractors-plant-machinery-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 46,
        articleUrl: 'fire-and-allied-perils-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 47,
        articleUrl: 'business-interruption-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 48,
        articleUrl: 'marine-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 49,
        articleUrl: 'event-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 50,
        articleUrl: 'sme-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 54,
        articleUrl: 'yacht-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 55,
        articleUrl: 'group-life-insurance/articles/',
        buPageUrl: ''
    },
    {
        productId: 57,
        articleUrl: 'trade-credit-insurance/articles/',
        buPageUrl: ''
    }
]

export const BANKING_PRODUCTS = ["/bank-accounts", "/credit-cards", "/personal-loans", "/car-loans", "/mortgage-loan", "/credit-score"]
