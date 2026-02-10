const qa = {
  ENV: 'qa',
  BASE_URL: 'https://apiqa.policybazaar.ae',
  // CHAT_URL: 'https://chatbot.policybazaar.com/livechat',
  CHAT_URL: '',
  CDN_URL: 'https://cdnqa.policybazaar.ae',
  ORIGIN_URL: 'https://uaeqa.policybazaar.ae',
  DOMAIN_URL: 'https://uaeqa.policybazaar.ae/',
  MYACCOUNT_URL: 'https://account.qa.policybazaar.ae',
  MY_ACCOUNT_LOGIN_URLS: 'https://accountqa.policybazaar.ae/login',
  DAPI_APP_KEY: 'd71252e893d8e111fae694d2965a938b28020c8789821d088394c17a5c7dd890',
  whatsappNumber: 919266048877,
  whatsappNumberText: '9266048877',
  callNumber: '800 800 001',
  sourceId: 3,
  PB_INDIA_APP_STORE: 'https://apps.apple.com/in/app/policybazaar-compare-buy-save/id956740142?mt=8',
  PB_INDIA_PLAY_STORE: 'https://play.google.com/store/apps/details?id=com.policybazaar',
  PAYMENT_DOMAIN_URL: 'paymentqa.policybazaar.ae',
  VAPID_KEY: 'BHHIkoDvNX0VPpZiy-kzLOOVe_rA1Hbqn2DRC-KOCVa6nn4F2rfj3RiIbLq9yadviZ5rZ6Pyw7Zq_hkUumJbo6A',
  APPS_FLYER_KEY:'yTiPhZofn4vjzgPgrp8YPU',
  APPS_FLYER_APP_ID_ANDROID: 'ae.policybazaar',
  APPS_FLYER_APP_ID_IOS: 'id1498734317',
  SENTRT_DSN: 'https://56e682a2981a03e3bcd37ac7ce2ff31b@o4509202066309120.ingest.us.sentry.io/4509552280469504',
  LOGO_URL: 'https://cdn.policybazaar.ae/common/images/logo.svg',
  PUBLIC_KEY: '-----BEGIN PUBLIC KEY-----\nMIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAjl4dCw5FfoPW9odrFmHK\nPhDdA1J8Uoz0LRrxD4Ev0r1d76OXt6e1mdhhLsBRBzyXzG8UUnkTnE8MyjooHK3A\nAsB8VkYnx/D4dajX9cIF6hiC83CH2cYJbMAL+Z2Xwr0hkQtRU2gAmIUViMJE5fZq\nDvaAskc9RU2OiQD2TKrFnmHbVGwPmy8GRUjYaMjrin+FKin0g4pKZImQm+9UcEhG\nWyBtsaHi2l6rbU7fiOCIkm6epwiu/CxS94Koni5wMty0oPhExMMB2q/TGwq09QYy\nzUpnySEgYsjehMDjt7b84g7os8gKg0K26K90gsqYsX/pXR4e+pQK6wrXKGYRpdNp\nt2R9G1Ide2/YjK2cZTlG6DmwDwXfFVkOHuJ2Qn1X0giBZUUWb8/a7EH0bl9VJvBR\npEAnPLm3LhXB0JSaEDGoEjiqGLyC4ZjtHIN/pHKZlw3q8hjnGvG1hjyi3KSZ/vby\naBS8SSY2OpwOdJ9cJRNJRww3+K+JaAE8bcw/MmSdqVdsFLrg0AgdVEMA/U96tyQp\nnCw05TPxcQyllR4PGA9rKuZP4TVcVWIeeWnZNL/rf/XmcvRK5yfIm4rhuB/mA1o+\nYwgWjks03X8VAfZsF7RhR/xBNwa9fYG03NqzQjZHZQDlBTsbA5vE3H5iiSLXHZ6T\nEW1tPPc4cRLPupZu1Q6ETH8CAwEAAQ==\n-----END PUBLIC KEY-----',
};

const prod = {
  ENV: 'prod',
  BASE_URL: 'https://api.policybazaar.ae',
  // CHAT_URL: 'https://pbchat.policybazaar.com/livechat',
  CHAT_URL: '',
  CDN_URL: 'https://cdn.policybazaar.ae',
  ORIGIN_URL: 'https://www.policybazaar.ae',
  DOMAIN_URL: 'https://www.policybazaar.ae/',
  MYACCOUNT_URL: 'https://account.policybazaar.ae',
  MY_ACCOUNT_LOGIN_URLS: 'https://account.policybazaar.ae/login',
  DAPI_APP_KEY: 'ccaa45a0a82ac32afb7fc461f2694e0cb9c8401d27a8662e3baffdb67f88f3ed',
  whatsappNumber: 971561454543,
  whatsappNumberText: '561454543',
  callNumber: '800 800 001',
  sourceId: 3,
  PB_INDIA_APP_STORE: 'https://apps.apple.com/in/app/policybazaar-compare-buy-save/id956740142?mt=8',
  PB_INDIA_PLAY_STORE: 'https://play.google.com/store/apps/details?id=com.policybazaar',
  PAYMENT_DOMAIN_URL: 'payment.policybazaar.ae',
  VAPID_KEY: 'BHHIkoDvNX0VPpZiy-kzLOOVe_rA1Hbqn2DRC-KOCVa6nn4F2rfj3RiIbLq9yadviZ5rZ6Pyw7Zq_hkUumJbo6A',
  APPS_FLYER_KEY:'yTiPhZofn4vjzgPgrp8YPU',
  APPS_FLYER_APP_ID_ANDROID: 'ae.policybazaar',
  APPS_FLYER_APP_ID_IOS: 'id1498734317',
  SENTRT_DSN: 'https://ea5411ed28dd946db6e130f49c817d82@o4509202066309120.ingest.us.sentry.io/4509552322084865',
  LOGO_URL: 'https://cdn.policybazaar.ae/common/images/logo.svg',
  PUBLIC_KEY: '-----BEGIN PUBLIC KEY-----\nMIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAonMdhNvZ/tzEbeCHZgOw\nTcM6mcda4uBTXNqgZzd1ZZCrBhxt3soij/y+N1GG3St4jmwDfMN7qZQKMuoKkZhy\nMZa/80mn2JTFqPavs2GXfu0RFWoasWf8MtG222phD6ueSlXw9GytxMLgLyKdH0Bs\noV/3zP9OPdVKPZLgzwX6PlaQA6N7vOBpi+z2Egz96Pd7d9/dnWlnaj/XCl9kthIk\n/NIV+NkrOzRpOIB0Q2Ci2TzCcwMv/WIz8Oi33O0EkooT/t0NLYcNVURB5g1aMbB0\nF72r21vEeOqMFoBd0zJD06riJjo1FQ5+A1i6AdJtYTn+jF3EU4EXUTRQuwc/kw2R\nRK7C1eqAIv4cUGKE4zfLAVKrX8cX0NZvJACXjqqemkO9qQ0cK4s2oIVCBQ79mO8J\noRk7J3U0KrGypRNErL1wzUTGUfg+XA5qU8N+exYcvLlm93HpD+yhVU1TO8AE6749\nQl7GzkaXXCeCqG1UyZXpDNnpUhRRq/wWO1BZzxpuiRWk1IWHCygc26Lp8yVOZY6u\nE9yQDje5EcFCS16+mMdX3wsSgoHzsCZJqdKR6IavBBLC8LOlx+BmekMkzky8jRNs\n6gO4C/fKQ3vLj7stfI3Js+I00y+YBqUWUn1B07zkry9ltcFKfQiqikDn0aZuZ0Uc\nAnvCiLRihwp17YzOxG9ZQT8CAwEAAQ==\n-----END PUBLIC KEY-----',
};

const config = qa;

/**
 * Return base url.
 */
export const BaseUrl = () => {
  return config.BASE_URL;
};

/**
 * Return CDN url.
 */
export const CdnUrl = () => {
  return config.CDN_URL;
};

export default {
  ...config,
};

/**
 * Get Headers
 */
export const getHeaders = () => {
  return {
    'Content-Type': 'application/json',
  };
};
