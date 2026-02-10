const {buildUrl, buildMyAccountUrl} = require('../api/MobileDeviceService');

export const Register_FCM_Tocken_URL = buildUrl('/report/push/register')
export const Login_Url = buildUrl('/account/auth/sendOtp');
export const Login_Url2 = buildUrl('/user/sendOtp');
export const Verify_Url = buildUrl('/account/auth/verifyOtp');
export const Verify_Url2 = buildUrl('/user/otp');
export const Webengage_Encryption_Url = buildUrl('/seo/webengage/enc');
export const Recent_Search_Url = buildUrl('/user/recentSearches');
export const Device_Uuid = buildUrl('/user/device');
export const VisitId_Url = buildUrl('/user/visit');
export const IsIndian_Url = buildUrl('/user/isIndianIp');
export const GET_COUNTRY_Url = buildUrl('/user/countries/calling_codes');
export const VALIDATE_WHATAPP_Url = buildUrl('/user/validate_whatsapp_number');
export const UPDATE_WHATAPP_NUMBER_Url = buildUrl('/user/enquiry/');
export const UPDATE_ENQUIRY = buildUrl('/user/enquiry');
export const Home_Page_Json_Url = buildUrl('/user/home/config');
export const My_Account_Profile_Url = buildUrl('/account/profile');
export const My_CREATE_PROFILE_Url = buildUrl('/user/updateUser');
export const My_Account_Base_Url = buildMyAccountUrl();
export const Customer_Vouchers_Url = buildMyAccountUrl('/account/vouchers/customerVouchers');
export const Get_Claims_Policies = buildMyAccountUrl('/account/booking/getClaimsPolicies');
export const Get_Raise_Query = buildMyAccountUrl('/account/raiseAQuery/getCustomerTickets');

export const Register_steps_campaign = buildUrl('/report/campaign');
export const Sync_steps_campaign = buildUrl('/report/campaigns');
export const Coins_History_Url = buildUrl('/report/pbCoins/transactions');

export const Car_Plan_Url = buildUrl('/car/plan/v2');
export const Car_PlanV2_Url = buildUrl('/car/plan/v2');
export const Invest_Plan_Url = buildUrl('/investment/plan');
export const Term_Plan_Url = buildUrl('/term/plan');
export const Travel_Plan_Url = buildUrl('/travel/plan');
export const Health_Plan_Url = buildUrl('/health/plan');
export const Bike_Plan_Url = buildUrl('/bike/plan');
export const Warranty_Plan_Url = buildUrl('/warranty/plan');
export const Add_On_Url = buildUrl('/user/addons');
export const GET_Voucher_Url = buildUrl('/user/getVouchers');
export const GET_CrossSell_Url = buildUrl('/home/crossSell');
export const TRAVEL_CrossSell_Url = buildUrl('/travel/addOn/crossSell');
export const TRAVEL_ADDON_PLAN = buildUrl('/travel/addOn/plan');
export const REMOVE_REFERAL = buildUrl('/user/enquiry/referral/');
export const Apply_Coupon_Url = buildUrl('/user/apply_coupon');
export const Payment_Gateways_Url = buildUrl('/payments/payment_gateways');
export const Referral_Url = buildUrl('/user/enquiry/referral');
export const My_Policies_Url = buildUrl('/account/booking/userBookings');
export const Policy_Details_Url = buildUrl('/account/lead-details/');
export const Signed_Url = buildUrl('/account/signed-url');
export const Queries_Url = buildUrl('/account/raiseAQuery/getCustomerTickets');
export const Products_Url = buildUrl('/account/raiseAQuery/getProducts');
export const Raise_A_Query_Url = buildUrl('/account/raiseAQuery/raiseTicket');
export const Update_A_Query_Url = buildUrl('/account/raiseAQuery/updateTicket');
export const MyAccount_Recent_Search_Url = buildUrl('/account/recent-searches');
export const Get_Visit_Url = buildUrl('/account/goVisit/journeyUrl');
export const User_Otp_Url = buildUrl('/user/sendOtp');
export const Verify_User_Otp_Url = buildUrl('/user/otp');
export const Upload_Document_Url = buildUrl('/documents/uploadDocument');
export const Remove_Signature_Url = buildUrl(
  '/report/maf/removeSignatureBackground',
);
export const Generate_Maf_Signature_Url = buildUrl('/report/maf/generatePdf');
export const Generate_Signed_Maf_Signature_Url = buildUrl(
  '/report/maf/generateSignedPdf',
);
export const Generate_Signature_Url = buildUrl('/report/generate_quotation');
export const Get_Signed_Url = buildUrl('/documents/getSignedUrl');
export const Delete_MAF_URL = buildUrl('/user/user_documents/delete');
export const Proposal_Form_URL = buildUrl('/user/enquiries');
export const Get_Communication_History_URL = buildUrl(
  '/account/user/communicationHistory',
);
export const Get_Amendment = buildUrl('/user/enquiryAmendment');
export const Car_Quotes_Url = buildUrl('/car/quotes/v2');
export const Term_Quotes_Url = buildUrl('/term/quotes');
export const Travel_Quotes_Url = buildUrl('/travel/quotes');
export const Health_Quotes_Url = buildUrl('/health/quotes/v2');
export const Bike_Quotes_Url = buildUrl('/bike/quotes');
export const Warranty_Quotes_Url = buildUrl('/warranty/quotes');
export const Home_Quotes_Url = buildUrl('/common/home/quotes');
export const Investment_Quotes_Url = buildUrl('/investment/quotes');
export const Sort_Filters_Url = buildUrl('/user/operations_filter');
export const Submit_Filters_Url = buildUrl('/user/filters');
export const Short_List_Plan_Url = buildUrl('/user/get_shortlist_plan');
export const Add_Remove_Short_List = buildUrl('/user/shortlist_plan');
export const Comparision_Url = buildUrl('/user/comparison_details');
export const Car_Comparision_Url = buildUrl('/car/comparision');
export const Health_Comparision_Url = buildUrl('/health/comparision');
export const User_Selection_Url = buildUrl('/user/user_selection');
export const Enquiries_Url = buildUrl('/user/enquiries');
export const Car_Comparison__Refferal_Url = buildUrl(
  '/car-insurance/buy-insurance/comparison',
);
export const Get_All_Features = buildUrl('/health/getAllFeatures');
export const Get_All_CoverageType = buildUrl('/health/coverageType');
export const Get_All_Plan_Offers = buildUrl('/health/getAllPlanOffers');
export const Get_All_Plan_Quotes_Offers = buildUrl(
  '/health/getAllPlanQuotesOffers',
);
export const Network_Hospitals = buildUrl('/health/network_hospitals/');
export const Garage_List = buildUrl('/car/garageList/');
export const Generate_Filtered_NetworkList_Pdf_URL = buildUrl(
  '/report/generateFilteredNetworkListPdf',
);
export const Generate_Filtered_GarageList_Pdf_URL = buildUrl(
  '/report/generatePlanGaragePdf',
);
export const Copayments_Groups_URL = buildUrl('/health/copayments-groups');
export const Get_Payment_History_Url = buildUrl(
  '/account/payment/ordersForUser',
);
export const Enquiry_Url = buildUrl('/user/enquiry');
export const Payment_Booking_Url = buildUrl('/payments/booking');
export const Get_Installment_Url = buildUrl('/payments/getInstallments');
export const Get_Health_Plan_V2_Url = buildUrl('/health/plan/v2');
export const Get_Fallback_Prequote_Url = buildUrl('/user/');
export const Get_Report_PaymentLinkRequest_Url = buildUrl(
  '/report/paymentLinkRequest',
);
export const MaturityCalculator_Url = buildUrl(
  '/investment/maturityCalculator',
);
export const Get_EnquiryDetailsByEvent_Url = buildUrl(
  '/user/getEnquiryDetailsByEvent',
);

export const Get_CampaignDetails_Url = buildUrl('/report/campaigns');
export const Payment_APPLE_PAY_AUTH_Url = buildUrl('/payments/pay/applePay');
export const Payment_APPLE_PAY_VerifySession_Url = buildUrl(
  '/payments/verifySession/applePay',
);
export const Get_MyAccount_Token_From_ShortToken = buildUrl(
  '/user/getMyAccountTokenFromShortToken',
);
export const Get_QuotesPageAddons = buildUrl('/user/getQuotesPageAddons');

export const updateChassis = buildUrl('/user/user_vehicle_details/e_data/chassis');

export const Get_CreateLead = buildUrl('/user/v2/enquiry');
export const GENERATE_SIGNED_MAF_TERM = buildUrl('/report/term/maf/$enquiryId');


