/**
 * Created by awadhesh on 26/9/18.
 */
import { AppConfigs } from '../../../api/Configs.js';
import { EnvConstant } from '../utils/constants.js';

const isYknpJourney = false; //typeof window !== 'undefined' && window.location.href && window.location.href.includes('/yknp'); TODO
const dev = {
    API: {
        BASE_URL: "https://apiqa.policybazaar.ae/user/",
        CMS_BASE_URL: "http://localhost:40013/seo/",
        CMS_ADMIN_BASE_URL: "http://localhost:40011/admin/",
        HOME_URL: "http://localhost:5005/",
        MY_ACCOUNT: "https://apiqa.policybazaar.ae/account/",
        CAR_URL: "https://apiqa.policybazaar.ae/car/",
        URL: "https://apiqa.policybazaar.ae/",
        CREDIT_CARD_BASE_URL: "https://apiqa.policybazaar.ae/creditCards/seo/",
        BANK_ACCOUNTS_BASE_URL: "https://apiqa.policybazaar.ae/common/bankAccounts/seo/",
        HEALTH_BASE_URL: "https://apiqa.policybazaar.ae/health/",
        PB_SERVICE: 'https://pbqaserviceapiint.policybazaar.ae/',
        SYNC_DEVICES: "https://apiqa.policybazaar.ae/report/",
        PL_BASE_URL: "https://apiqa.policybazaar.ae/personalLoans",
        SME_BASE_URL :"https://apiqa.policybazaar.ae/common/sme/",
        HOME_INSURANCE_BASE_URL:"https://apiqa.policybazaar.ae/common/home/",
        AUTH_BASE_URL: "https://apiqa.policybazaar.ae/auth/",
    },
    SITE_BASE_URL: '/',
    ENV: EnvConstant.DEV,
    CDN_BASE_PATH: "https://cdnqa.policybazaar.ae",
    CDN_JSON_BASE_PATH: "https://cdnqa.policybazaar.ae/seo/jsons/",
    GA_TRACKING_ID: "UA-195125743-1",
    MY_ACCOUNT_WEBSITE_URL: "https://accountqa.policybazaar.ae/",
    BASE_PATH: "https://uaeqa.policybazaar.ae",
    INDIA_BASE_PATH: "https://www.policybazaar.com",
    PRECONNECT_PREFETCH: null,
    PARTNERED_DOMAINS: [],
    workerPool: {
        workerType: 'thread',
        minWorkers: 0,
        maxWorkers: 2,
        workerTerminateTimeout: 2000
    },
     auth : {
        partners : {
           seo : {
               partnerId : 'PB_1020',
               userName : 'seo',
           },
            uaeWeb : {
                "partnerId": "PB_1010",
                "userName": "uae_web"
            },
        }
    },
    bmsUrl: 'https://bmsintv2test.policybazaar.ae/auth',
    matrixUrl: 'https://pbmatrixqa.policybazaar.ae/',
    CubeAPM_Script: ""
};

const qa = {
    API: {
        BASE_URL: "https://apiqa.policybazaar.ae/user/",
        CMS_BASE_URL: "https://apiqa.policybazaar.ae/seo/",
        CMS_ADMIN_BASE_URL: "https://apiqa.policybazaar.ae/admin/",
        HOME_URL: "https://uaeqa.policybazaar.ae/",
        MY_ACCOUNT: "https://apiqa.policybazaar.ae/account/",
        CAR_URL: "https://apiqa.policybazaar.ae/car/",
        URL: "https://apiqa.policybazaar.ae/",
        CREDIT_CARD_BASE_URL: "https://apiqa.policybazaar.ae/creditCards/seo/",
        BANK_ACCOUNTS_BASE_URL: "https://apiqa.policybazaar.ae/common/bankAccounts/seo/",
        HEALTH_BASE_URL: "https://apiqa.policybazaar.ae/health/",
        TERM_BASE_URL:"https://apiqa.policybazaar.ae/term/",
        INVESTMENT_BASE_URL:"https://apiqa.policybazaar.ae/investment/",
        PB_SERVICE: 'https://pbqaserviceapiint.policybazaar.ae/',
        SYNC_DEVICES: 'https://apiqa.policybazaar.ae/report/',
        PL_BASE_URL: "https://apiqa.policybazaar.ae/personalLoans",
        SME_BASE_URL :"https://apiqa.policybazaar.ae/common/sme/",
        HOME_INSURANCE_BASE_URL:"https://apiqa.policybazaar.ae/common/home/",
        AUTH_BASE_URL: "https://apiqa.policybazaar.ae/auth/",
    },
    SITE_BASE_URL: '/',
    ENV: EnvConstant.QA,
    CDN_BASE_PATH: "https://cdnqa.policybazaar.ae/",
    CDN_JSON_BASE_PATH: "https://cdnqa.policybazaar.ae/seo/jsons/",
    GA_TRACKING_ID: "UA-116554152-2",
    MY_ACCOUNT_WEBSITE_URL: "https://accountqa.policybazaar.ae/",
    BASE_PATH: "https://uaeqa.policybazaar.ae",
    INDIA_BASE_PATH: "https://www.policybazaar.com",
    whatsappNumber : 919266048877,
    whatsappNumberText: "919266048877",
    carWhatsappNumber: '919266048877',
    redis: {
            prefix: 'PREQUOTES',   // NOTE: all keys must start with "PREQUOTES"
            htmls: {
                key: 'PAGE-HTML',
                expiry: 30 * 60
            },
            redirections: {
                key: 'REDIRECTIONS',
                expiry: 30*60
            },
            pages: {
                key: 'PAGES',
                expiry: 30*60
            },
            reviews: {
                key: 'REVIEWS',
                expiry: 30*60
            },
            sitemap: {
                key: 'SITEMAP',
                expiry: 30*60
            },
            componentConfig : {
                key : 'COMPONENT_CONFIG',
                expiry: 24*60*60
            },
            webhookLog : {
                key : 'WEBHOOK_LOG',
            },
            extractCSS: {
                key: 'queue:extractcss'
            },
            worker: {
                lockKey: 'lock:worker',
                key: 'worker',
                expiry: 24 * 60 * 60
            },
            rateLimiter: {
                key: 'limit:primary',
                burstKey: 'limit:burst'
            }
    },
    ratelimitOpts: {
        primary: {
            points: 200,
            duration: 300,
            pointsToConsume: 2, //means : 100 requests in 5 minutes
            blockDuration: 20
        },
        burst: {
            points: 40, 
            duration: 10, 
            pointsToConsume: 2, //means : 20 requests in 10 seconds
            blockDuration: 10
        }
    },
    workerPool: {
        workerType: 'thread',
        minWorkers: 0,
        maxWorkers: 1,
        maxQueueSize : 4000,
        workerTerminateTimeout: 2000
    },
    support: {
        number: '561454543',
        label: '56 145 4543'
    },
    pbCars24: {
        number: '042156554',
        label: '04 215 6554'
    },
    CARE_EMAIL: "care@policybazaar.ae",
    COMPLAINTS_EMAIL: "complaints@policybazaar.ae",
    YKNP: isYknpJourney,
    PRECONNECT_PREFETCH: {
        preconnects: ['https://cdnqa.policybazaar.ae',
        'https://cdn.policybazaar.ae',
        'https://static.pbcdn.ae',
        'https://apiqa.policybazaar.ae'],
        dnsPrefetches: ['https://cdnqa.policybazaar.ae',
        'https://cdn.policybazaar.ae',
        'https://static.pbcdn.ae',
        'https://apiqa.policybazaar.ae',
        'https://www.googletagmanager.com',
        'https://www.google-analytics.com',
        'https://analytics.google.com']

        // 'https://cdnqa.policybazaar.ae',
        // 'https://cdn.policybazaar.ae',
        // 'https://static.pbcdn.ae',
        // 'https://apiqa.policybazaar.ae',

        // 'https://www.googletagmanager.com',
        // 'https://www.google-analytics.com',
        // 'https://analytics.google.com',
        // 'https://stats.g.doubleclick.net',
        // 'https://www.google.co.in',
        // 'https://www.google.com',

        // 'https://inz76aa320.in.webengage.co',
        // 'https://widgets.in.webengage.com',
        // 'https://wsdk-files.in.webengage.com',
        // 'https://c.in.webengage.com'
    },
    bmsUrl: 'https://bmsintv2test.policybazaar.ae/auth',
    matrixUrl: 'https://pbmatrixqa.policybazaar.ae/',
    PARTNERED_DOMAINS: [
        'https://*.pekoapp.com',
        'https://*.peko.one',
    ],
    auth: {
        partners: {
            seo: {
                partnerId: 'PB_1020',
                userName: 'seo',
            },
            uaeWeb : {
                "partnerId": "PB_1010",
                "userName": "uae_web"
            },
        }
    },
    CubeAPM_Script: ""
};

const prod = {
    API: {
        BASE_URL: "https://api.policybazaar.ae/user/",
        CMS_BASE_URL: "https://api.policybazaar.ae/seo/",
        CMS_ADMIN_BASE_URL: "https://apiqa.policybazaar.ae/admin/",
        HOME_URL: "https://www.policybazaar.ae/",
        MY_ACCOUNT: "https://api.policybazaar.ae/account/",
        CAR_URL: "https://api.policybazaar.ae/car/",
        URL: "https://api.policybazaar.ae/",
        CREDIT_CARD_BASE_URL: "https://api.policybazaar.ae/creditCards/seo/",
        BANK_ACCOUNTS_BASE_URL: "https://api.policybazaar.ae/common/bankAccounts/seo/",
        HEALTH_BASE_URL: "https://api.policybazaar.ae/health/",
        TERM_BASE_URL:"https://api.policybazaar.ae/term/",
        INVESTMENT_BASE_URL:"https://api.policybazaar.ae/investment/",
        PB_SERVICE: 'https://pbqaserviceapiint.policybazaar.ae/',
        SYNC_DEVICES: "https://api.policybazaar.ae/report/",
        PL_BASE_URL: "https://api.policybazaar.ae/personalLoans",
        SME_BASE_URL :"https://api.policybazaar.ae/common/sme/",
        HOME_INSURANCE_BASE_URL:"https://api.policybazaar.ae/common/home/",
        AUTH_BASE_URL: "https://api.policybazaar.ae/auth/",
    },
    SITE_BASE_URL: '/',
    ENV: EnvConstant.PROD,
    CDN_BASE_PATH: "https://cdn.policybazaar.ae/",
    CDN_JSON_BASE_PATH: "https://cdn.policybazaar.ae/seo/jsons/",
    GA_TRACKING_ID: "UA-116554152-1",
    MY_ACCOUNT_WEBSITE_URL: "https://account.policybazaar.ae/",
    BASE_PATH: "https://www.policybazaar.ae",
    INDIA_BASE_PATH: "https://www.policybazaar.com",
    whatsappNumber: 971561454543,
    whatsappNumberText: "971561454543",
    carWhatsappNumber: '971561454543',
    redis: {
            prefix: 'PREQUOTES',
            htmls: {
                key: 'PAGE-HTML',
                expiry: 24*60*60
            },
            redirections: {
                key: 'REDIRECTIONS',
                expiry: 24*60*60
            },
            pages: {
                key: 'PAGES',
                expiry: 12*60*60
            },
            reviews: {
                key: 'REVIEWS',
                expiry: 24*60*60
            },
            sitemap: {
                key: 'SITEMAP',
                expiry: 4*60*60
            },
            componentConfig : {
                key : 'COMPONENT_CONFIG',
                expiry: 24*60*60
            },
            webhookLog : {
                key : 'WEBHOOK_LOG',
            },
            extractCSS: {
                key: 'queue:extractcss'
            },
            worker:{
                lockKey: 'lock:worker',
                key: 'worker',
                expiry: 24*60*60
            },
            rateLimiter : {
                key : 'limit:primary',
                burstKey : 'limit:burst'
            }
    },
    ratelimitOpts: {
        primary : {
            points: 200, 
            duration: 300, 
            pointsToConsume: 2, //means : 100 requests in 5 minutes
            blockDuration: 0
        },
        burst : {
            points: 40, 
            duration: 10, 
            pointsToConsume: 2, //means : 20 requests in 10 seconds
            blockDuration : 0
        }
    },
    workerPool : {
        workerType: 'thread',
        minWorkers: 0,
        maxWorkers: 1,
        maxQueueSize: 4000,
        workerTerminateTimeout: 2000
    },
    support: {
        number: '561454543',
        label: '56 145 4543'
    },
    pbCars24: {
        number: '042156554',
        label: '04 215 6554'
    },
    CARE_EMAIL: "care@policybazaar.ae",
    COMPLAINTS_EMAIL: "complaints@policybazaar.ae",
    YKNP: isYknpJourney,
    PRECONNECT_PREFETCH: {
        preconnects: [
        'https://cdn.policybazaar.ae',
        'https://static.pbcdn.ae',
        'https://api.policybazaar.ae'
        ],
        dnsPrefetches: [
        'https://cdn.policybazaar.ae',
        'https://static.pbcdn.ae',
        'https://api.policybazaar.ae',
        'https://www.googletagmanager.com',
        'https://www.google-analytics.com',
        'https://analytics.google.com'
        ]

        // 'https://cdn.policybazaar.ae',
        // 'https://static.pbcdn.ae',
        // 'https://api.policybazaar.ae',

        // 'https://www.googletagmanager.com',
        // 'https://www.google-analytics.com',
        // 'https://analytics.google.com',
        // 'https://stats.g.doubleclick.net',
        // 'https://www.google.co.in',
        // 'https://www.google.com',

        // 'https://inzd3a49c4c.in.webengage.co',
        // 'https://widgets.in.webengage.com',
        // 'https://wsdk-files.in.webengage.com',
        // 'https://c.in.webengage.com'
    },
    bmsUrl: 'https://bms.policybazaar.ae/auth',
    matrixUrl: 'https://pbmatrix.policybazaar.ae/',
    PARTNERED_DOMAINS: ['https://*.peko.one'],
    auth : {
        partners : {
           seo : {
               partnerId : 'PB_1020',
               userName : 'seo',
           },
            uaeWeb : {
                "partnerId": "PB_1010",
                "userName": "uae_web"
            },
        }
    },
    CubeAPM_Script: "https://cdn.policybazaar.ae/pbuae/common/cube_apm.js"
};

const config = AppConfigs == 'prod' ? prod : qa ; 

export default {
    ...config
};
