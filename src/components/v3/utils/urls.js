/**
 * Created by awadhesh on 26/9/18.
 */
import config from "../config/config.js";
import { CountryProductIds, DEFAULT_DOMAIN_ID } from "./constants.js";

export const URL_CONSTANT = {
   /**
    * Common urls
    * todo : add common urls here
    */

   /**
    * Client urls
    */
   // ------------- Jry urls ------------- //
   CREATE_VISIT: `${config.API.BASE_URL}visit`,
   CREATE_DEVICE: `${config.API.BASE_URL}device`,
   CREATE_ENQUIRY: `${config.API.BASE_URL}enquiry`,
   GET_GENDER_LIST: `${config.API.BASE_URL}genders`,
   GET_SMOKER_LIST: `${config.API.BASE_URL}smokers`,
   SPLASH_POPUP: `${config.API.BASE_URL}splash`,
   GET_EXIT_INTENT: `${config.API.BASE_URL}exit_intent`,
   ALL_USER_FORM: `${config.API.BASE_URL}screen/1`,
   RAISE_QUERY_GET_PRODUCTS: `${config.API.BASE_URL}raise_query/get_products`,
   RAISE_QUERY_GET_ISSUES: (productId) =>
      `${config.API.BASE_URL}raise_query/get_issue_types/${productId}`,
   RAISE_QUERY_GENERATE_TICKET: `${config.API.BASE_URL}raise_query/raise_ticket`,
   GET_USER_BOOKINGS: (mobileNumber) => `${config.API.BASE_URL}user_bookings/${mobileNumber}`,
   SEND_OTP_RAISE_QUERY: (mobileNumber) =>
      `${config.API.BASE_URL}otp/mobile_number/${mobileNumber}`,
   VERIFY_OTP_RAISE_QUERY: `${config.API.BASE_URL}otp`,
   CREATE_LEAD: `${config.API.BASE_URL}lead_details`,
   GET_BUSINESS_INSURANCE: `${config.API.BASE_URL}home/banking_insurance`,
   RECENT_SEARCHES: `${config.API.BASE_URL}recentSearches`,
   SEND_VERIFICATION_CODE: `${config.API.BASE_URL}sendOtp`,
   GET_CACHED_DATA: (countryProductId, enquiryId) =>
      `${config.API.BASE_URL}${countryProductId}/enquiries/${enquiryId}/prequote`,
   MY_ACCOUNT_SEND_OTP: `${config.API.MY_ACCOUNT}auth/sendOtp`,
   MY_ACCOUNT_VERIFY_OTP: `${config.API.MY_ACCOUNT}auth/verifyOtp`,
   GET_CAR_PREMIUM: `${config.API.CAR_URL}calculate_min_premium`,
   GET_QRCODE: `${config.API.SYNC_DEVICES}getQrForWebToMobile`,
   GET_OTP: `${config.API.SYNC_DEVICES}getOtpForMobileToWeb`,
   VERIFY_OTP_SYNC_DEVICES: `${config.API.SYNC_DEVICES}verifyOtpForMobileToWeb`,
   TICKET_DETAILS: `${config.API.BASE_URL}getTicketDetails`,
   ESCALATE_TICKET: `${config.API.BASE_URL}escalateTicket`,
   GET_TPAS: `${config.API.BASE_URL}health/tpas`,
   SAVE_LOGS: `${config.API.URL}analytics/dumpLogs`,
   CAR_COMPARISON: `${config.API.URL}car/seo/comparision`,
   UPLOAD_DOC: `${config.API.URL}documents/uploadDocument`,
   GET_CACHED_DATA_CUST_REF: (countryProductId) =>
      `${config.API.BASE_URL}${countryProductId}/prequote`,
   UPLOAD_FILE: `${config.API.URL}documents/uploadPreQuoteDocument`,
   GET_DOC_URL: `${config.API.URL}documents/getPreQuoteDocumentUrl`,
   GET_OCR_DATA: `${config.API.URL}documents/getOcrDataByDocIds`,
   ENQUIRIES: `${config.API.BASE_URL}enquiries`,
   GET_CACHED_DATA_LEAD_OR_ENQUIRYID: (countryProductId, enquiryId) =>
      `${config.API.BASE_URL}${countryProductId}/prequote`,
   CBD_REFERRAL_LEADS: `${config.API.BASE_URL}cbdReferralLeads`,
   SAVE_RATING: `${config.API.CMS_BASE_URL}create_rating`,

   //------------------- CMS urls -------------------//
   SAVE_RATING: `${config.API.CMS_BASE_URL}create_rating`,
   ENCRYPT: `${config.API.CMS_BASE_URL}webengage/enc`,
   GET_PRODUCT_ARTICLE_PREVIEW: (domainId) =>
      `${config.API.CMS_BASE_URL}product_article_preview?domainId=${domainId}`,
   GET_QUOTES: (url, productId, pageTypeId, domainId) =>
      `${config.API.CMS_BASE_URL}get_quotes/${url}/${productId}/${pageTypeId}/${domainId}`,

   /**
    * Server urls
    * getfirstFieldOptions dynamic url
    * getBestQuotes dynamic url
    * getFilterOptions dynamic url (filter pages)
    */

   // ------------- Jry urls ------------- //
   GET_HEADER_LOGO: `${config.API.BASE_URL}home/headerlogo`,
   GET_AUTH_TOKEN: `${config.API.AUTH_BASE_URL}token`,
   CAR_USER_FORM: (type, pageTypeId) =>
      pageTypeId
         ? `${config.API.BASE_URL}screen/1?type=${type}&pageTypeId=${pageTypeId}`
         : `${config.API.BASE_URL}screen/1?type=${type}`,
   GET_NETWORK_HOSPITALS: `${config.API.HEALTH_BASE_URL}seo/network-hospitals`,
   GET_DYNAMIC_TABLE_URL: (productId, type) => {
      let url = "";
      switch (productId) {
         case CountryProductIds.TERM_INSURANCE:
            switch (parseInt(type)) {
               case 1:
                  url = `${config.API.URL}term/seo/dynamicPlans`;
                  break;
            }
            break;
      }
      return url;
   },
   GET_HEALTH_ALL_INSURERS: `${config.API.HEALTH_BASE_URL}allInsurers?hasNetworkPage=1`,
   GET_SITEMAP_XML: `${config.CDN_BASE_PATH}sitemap/sitemap.xml`,
   GET_SITEMAP_XML2: `${config.CDN_BASE_PATH}pbuae/sitemap/sitemap.xml`,
   GET_POLICY_DETAILS: (planId, cityId, providerId) =>
      `${config.API.URL}health/seo/plan_details/${planId}/${cityId}${providerId ? `/${providerId}` : ""}`,
   GET_FILTERS: `${config.API.URL}health/seo/filters`,
   GET_SEO_QUOTES: `${config.API.URL}health/seo/quotes`,
   GET_INTERNAL_IPS: `${config.API.BASE_URL}internalIps`,

   //------------------- CMS urls -------------------//
   Get_LATEST_ARTICLES: (domainId = DEFAULT_DOMAIN_ID) =>
      `${config.API.CMS_BASE_URL}latest_articles?domainId=${domainId}`,
   INCREMENT_PAGE_VIEW: `${config.API.CMS_BASE_URL}increment_page_view`,
   GET_RATING: (url, domainId) => `${config.API.CMS_BASE_URL}rating/${url}/${domainId}`,
   GET_LINKS: `${config.API.CMS_BASE_URL}get_links`,
   GET_JOURNEY_ELEMENT: (id, domainId) =>
      `${config.API.CMS_BASE_URL}journey_element/${id}/${domainId}`,
   GET_COMPONENT_CONFIG: `${config.API.CMS_BASE_URL}get_component_config`,
   GET_PAGE_BY_PAGE_TAG: ({
      skip = 0,
      limit = 20,
      sortBy = "updatedOn",
      sortOrder = "desc",
      productId = 0,
   }) =>
      `${config.API.CMS_BASE_URL}pages_by_page_tag?skip=${skip}&limit=${limit}&sortBy=${sortBy}&sortOrder=${sortOrder}&productId=${productId}`,
   GET_PAGE_DATA: (params) => {
      let url = `${config.API.CMS_BASE_URL}page_data?`;
      Object.keys(params).forEach((paramKey) => {
         url = `${url}${paramKey}=${params[paramKey]}&`;
      });
      return url;
      // url=`${url}domainId=${DEFAULT}`
   },
   GET_ARTICLE: (productId, pageTypeId = 2, domainId = 1, skip = 0, limit = 10) =>
      `${config.API.CMS_BASE_URL}product_articles/${productId}?skip=${skip}&limit=${limit}&domainId=${domainId}&pageTypeId=${pageTypeId}`,
   GET_SITEMAP: `${config.API.CMS_BASE_URL}sitemap`,
   GET_AUTHORS: (domainId = DEFAULT_DOMAIN_ID, pageAuthorId='') =>
      `${config.API.CMS_BASE_URL}authors?domainId=${domainId}&authorId=${pageAuthorId}`,
   GET_AUTHOR_BY_NAME: (name) => `${config.API.CMS_BASE_URL}author/${name}`,
   GET_REVIEWS_DATA: (params) => {
      let url = `${config.API.CMS_BASE_URL}filtered_reviews?`;
      Object.keys(params).forEach((paramKey) => {
         url = `${url}${paramKey}=${params[paramKey]}&`;
      });
      url = `${url}domainId=${DEFAULT_DOMAIN_ID}`;
      return url;
   },
   GET_REDIRECTIONS: `${config.API.CMS_BASE_URL}redirections/published?domainId=${DEFAULT_DOMAIN_ID}`,
   GET_PODCASTS: (params) => {
      let url = `${config.API.CMS_BASE_URL}podcast?`;
      Object.keys(params).forEach(paramKey => {
         url = `${url}${paramKey}=${params[paramKey]}&`
      })
      return url;
   },
   GENERATE_TOKEN: `${config.API.MY_ACCOUNT}auth/generateToken`,
   WHATSAPP_BASEURL: 'https://wa.me/',
   GET_CLAIMS: `${config.API.URL}car/getClaimProcessDetails`,
   GET_PLAN_FUND_DATA: (params) => {
      let url = `${config.API.URL}investment/allPlanFundData?`;
      Object.keys(params).forEach(paramKey => {
         url = `${url}${paramKey}=${params[paramKey]}&`
      })
      return url;
   }
};
