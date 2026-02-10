import Configs from "../../../../../api/Configs";

const API_ENDPOINTS = {
  device: '/user/device',
  oneLead: '/user/one_lead',
  visit: '/user/visit',
  headerLogo: '/user/home/headerlogo',
  indianIp: '/user/isIndianIp',
  enquiry: '/user/enquiries',
  plan: '/:product/plan',
  screenRenderer: '/user/screenRenderer',
  crossSell: '/home/crossSell',
  whatsappApi: '/user/enquiry/:enquiryId/iswhatsappenable',
  upload: '/documents/uploadDocument',
  customerOcrData: '/documents/customerOcrData',
  externalCustomerOcrData: '/documents/enquiryOcrData',
  saveDataToEnquiry: '/user/enquiry',
  getSignedUrl: '/documents/getSignedUrl',
  screenData: '/user/screenRenderer',
  dbrRatio: '/creditCards/dbr_calculate',
  pepStatus: '/user/aml/getStatus/:enquiryId',
  putEnquiry: '/user/enquiry',
  callingCode: '/user/countries/calling_codes',
  validate_whatsapp_number: '/user/validate_whatsapp_number',
  deleteDocument: '/user/user_documents/delete',
  dumpLogs: `/analytics/dumpLogs`,
  tatData: '/report/policy_tracker_template',
  docList: '/documents/getDocumentsList',
  docAiLog: '/analytics/docAiLogs',
  nbqEmail: '/report/send_nbq_email',
  headerLogoBanking: '/user/home/headerlogo/banking',
};

const environments = {
  qa: {
    env: 'qa',
    BASE_URL: 'https://apiqa.policybazaar.ae',
    HOME_URL: 'https://uaeqa.policybazaar.ae',
    CDN_URL: 'https://cdnqa.policybazaar.ae',
    PROD_CDN_URL: 'https://cdn.policybazaar.ae',
    BMS_URL: 'https://bmsintv2test.policybazaar.ae',
    MATRIX_URL: 'https://matrixqa.policybazaar.ae/pgv/',
    POSP_URL: 'https://partnersqa.policybazaar.ae/v2/admin/login',
    MAGNUM_URL: 'https://emea.sbox.magnumswissre.com/chany/',
    ADMIN_PANEL: 'https://accountqa.policybazaar.ae/policies?utm_source=myaccount&utm_medium=email&utm_campaign=issuance_email',
    ACCOUNT_URL: "https://accountqa.policybazaar.ae/login",
    NI_URL: "https://ni.pekoapp.com/system/corporate/insurance",
    PEKO_URL: "https://uatae.pekoapp.com/insurance",
    whatsappNumber: 917669180327,
    whatsappNumberText: '917669180327',
    ContactNumber: '800 800 001',
    DOMAIN_NAME: 'Policybazaar',
    api: {
      _url: 'https://apiqa.policybazaar.ae',
      endpoints: API_ENDPOINTS
    },
    auth : {
      partners : {
          uaeWeb : {
              "partnerId": "PB_1010",
              "userName": "uae_web"
          },
      }
    },
    headerLogo: API_ENDPOINTS.headerLogo,
  },
  prod: {
    env: 'prod',
    BASE_URL: 'https://api.policybazaar.ae',
    HOME_URL: 'https://policybazaar.ae',
    CDN_URL: 'https://cdn.policybazaar.ae',
    PROD_CDN_URL: 'https://cdn.policybazaar.ae',
    BMS_URL: 'https://bms.policybazaar.ae',
    MATRIX_URL: 'https://matrix.policybazaar.ae/pgv/',
    POSP_URL: 'https://partners.policybazaar.ae/v2/admin/login',
    MAGNUM_URL: 'https://emea.magnumswissre.com/qudra/',
    ADMIN_PANEL: 'https://account.policybazaar.ae/policies?utm_source=myaccount&utm_medium=email&utm_campaign=issuance_email',
    ACCOUNT_URL: "https://account.policybazaar.ae/login",
    NI_URL: "https://network.peko.one/system/corporate/insurance",
    PEKO_URL: "https://uae.peko.one/insurance",
    whatsappNumber: 97142472904,
    whatsappNumberText: '042472904',
    ContactNumber: '800 800 001',
    DOMAIN_NAME: 'Policybazaar',
    api: {
      _url: 'https://api.policybazaar.ae',
      endpoints: API_ENDPOINTS
    },
    auth : {
      partners : {
          uaeWeb : {
              "partnerId": "PB_1010",
              "userName": "uae_web"
          },
      }
    },
    headerLogo: API_ENDPOINTS.headerLogo,
  },
}

export const config = Object.freeze(environments[Configs.ENV]);


