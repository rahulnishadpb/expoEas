import Configs from "../../../api/Configs";

export const URL_CONSTANTS = {
    CHECKOUT_PAGE: '/checkout/',
    DEEP_LINKABLE_PATHS: [
        '/quotes/',
        '/thankyou/',
        '/checkout/',
        '/comparison/',
        '/proposal/',
    ],
    LOGOUT_PARAM: 'logout=true',
    HOME_URLS: [
        'https://www.policybazaar.ae/',
        'https://www.policybazaar.ae',
        'https://policybazaar.ae/',
        'https://policybazaar.ae',
        'https://api.policybazaar.ae/',
    ],
    QA_HOME_URLS: [
        'https://uaeqa.policybazaar.ae/',
        'https://uaeqa.policybazaar.ae',
    ],
    MY_ACCOUNT_LOGIN_URL: Configs.MY_ACCOUNT_LOGIN_URLS,
    WHATSAPP_URL_SEGMENTS: ['whatsapp.com/', 'https://api.whatsapp.com/'],
    PDF_EXTENSION: '.pdf',
    PAYMENT_PAGE_SEGMENT: 'ccavenue',
};

export const WEBVIEW_MESSAGE_TYPES = {
    REDIRECT: 'REDIRECT',
    SET_CHAT_PREFERENCE: 'SET_CHAT_PREFERENCE',
};

export const WEBVIEW_MESSAGE_ACTIONS = {
    EXPIRED: 'expired',
    REJECTED: 'rejected',
    CLOSE: 'close',
};