import React, {useEffect, useState, useMemo, useCallback} from 'react';
import {Linking, Platform} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import CookieManager from '@react-native-cookies/cookies';
import {
  thankyouEnquiries,
  getPlanDetails,
  createPaymentRequest,
} from './api/thankYouApiCall';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import {WebEngageManager} from '../../../config/analytics/WebEngageManager';
import ThankyouUI from './modules/ThankyouUI/ThankyouUI';
import Configs from '../../../api/Configs';
import {getPaymentGateways} from '../checkout/api/checkoutApiCall';
import {getReferralPremium} from '../../../utilities/Utils2';
import AppNav from '../../../config/AppNav';
import {
  enquiry,
  planData,
  paymentGateway,
  parentEnquiries,
  payButtonLabel,
  fallback,
  isPageLoading,
  isPaymentLoading,
  pageDetails,
  referralDetails,
  clearThankyouPage,
} from '../../../reducersV2/thankyouSlice';
import NoDataFound from '../noDataFound/NoDataFound';
import ValidationUtils from '../../../utilities/ValidationUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../utilities/StorageUtils';

const ThankYouPage = ({route}) => {
  const navigator = useNavigation();
  const dispatch = useDispatch();
  const parentEnquiriesData = useSelector(
    state => state?.thankyou?.parentEnquiries,
  );
  const plan = useSelector(state => state?.thankyou?.planData);
  const paymentGatewayData = useSelector(
    state => state?.thankyou?.paymentGateway,
  );
  const pageDetailsData = useMemo(
    () => ({
      enquiryId: route?.params?.enquiryId,
      refUrl: route?.params?.url,
      countryProductId: route?.params?.countryProductId,
    }),
    [
      route?.params?.enquiryId,
      route?.params?.url,
      route?.params?.countryProductId,
    ],
  );
  const [isApiFailed, setIsApiFailed] = useState(false);

  const activateEvent = useCallback(() => {
    try {
      const res = WebEngageManager();
      res?.CheckoutCompleted({page_url: route?.params?.url});
    } catch (err) {
      console.log(err);
    }
  }, [route?.params?.url]);

  const setIsLoader = useCallback(
    status => {
      dispatch(isPageLoading(status));
    },
    [dispatch],
  );

  const init = useCallback(async () => {
    if (
      !pageDetailsData?.enquiryId ||
      !pageDetailsData?.refUrl ||
      !pageDetailsData?.countryProductId
    ) {
      return;
    }
    setIsLoader(true);
    dispatch(clearThankyouPage());
    try {
      const response = await thankyouEnquiries(
        {enquiryIds: [pageDetailsData?.enquiryId]},
        pageDetailsData?.refUrl,
        pageDetailsData?.countryProductId,
      );
      dispatch(enquiry(response));
      if (response?.fallback) {
        shouldShowFallbackPopup({enquiries: response, v2Quotes: null});
      } else {
        trackThankYouEvent(response);
        StorageUtils.saveDataToStorage(
          StorageKeys.COUNTRYPRODUCT_ID,
          response?.enquiries?.[0]?.countryProductId,
        );
        StorageUtils.saveDataToStorage(
          StorageKeys.ENQUIRY_ID,
          response?.enquiries?.[0]?.enquiryId,
        );
        continueCallingApis(response);
      }
      setIsApiFailed(false);
    } catch (e) {
      console.error('Error fetching enquiries:', e);
      setIsApiFailed(true);
    } finally {
      setIsLoader(false);
    }
  }, [
    pageDetailsData,
    dispatch,
    continueCallingApis,
    setIsLoader,
    shouldShowFallbackPopup,
    trackThankYouEvent,
  ]);

  useEffect(() => {
    dispatch(pageDetails(pageDetailsData));
    activateEvent();
    init();
  }, [dispatch, pageDetailsData, activateEvent, init]);

  const shouldShowFallbackPopup = useCallback(
    ({enquiries, v2Quotes}) => {
      let newFallback = null;
      //fallback - type REDIRECT - don't show any popup , just redirect to that page
      //fallback - type POPUP - show popup and redirect on button click
      //fallback - type POPUP, subType chassis - show popup and redirect on button click
      if (enquiries && enquiries.fallback) {
        newFallback = enquiries.fallback;
      } else if (v2Quotes && v2Quotes.fallback) {
        newFallback = {
          ...v2Quotes.fallback,
          config: {
            ...v2Quotes.fallback?.config,
            message: v2Quotes.fallback?.config?.message,
          },
        };
      } else if (v2Quotes && v2Quotes?.next?.type === 'POPUP') {
        newFallback = {
          ...v2Quotes.next,
          config: {
            ...v2Quotes.next?.config,
            message: v2Quotes.next?.config?.message,
          },
        };
      }
      dispatch(
        fallback({
          fallbackObject: newFallback,
          isFallbackVisible: !newFallback?.config?.message,
        }),
      );
    },
    [dispatch],
  );

  const trackThankYouEvent = useCallback(
    async response => {
      try {
        const res = await AnalyticsManagerV2();
        const enq = response?.enquiries?.[0];
        res.ThankyouPageView({
          country_product_id: pageDetailsData?.countryProductId,
          utm_medium: enq?.utmMedium,
          source_id: enq?.sourceId?.id,
          utm_source: enq?.utmSource,
          utm_campaign: enq?.utmCampaign,
          device_id: enq?.deviceId,
          lead_id: enq?.pbMatrixLeadId,
          parent_lead_id: enq?.pbMatrixLeadId,
          enquiry_id: pageDetailsData?.enquiryId,
        });
      } catch (err) {
        console.error('Error in ThankyouPageView tracking:', err);
      }
    },
    [pageDetailsData?.countryProductId, pageDetailsData?.enquiryId],
  );

  const continueCallingApis = useCallback(
    async response => {
      fetchingPlanApi(response);
    },
    [fetchingPlanApi],
  );

  const fetchingPlanApi = useCallback(
    async response => {
      try {
        const userSelectionData = response?.enquiries?.[0]?.userSelections?.[0];
        const allEnquiries = response?.enquiries;
        const enquiryIdArray = allEnquiries?.find(
          enq =>
            enq?.enquiryType === 'PARENT_ENQUIRY' || enq?.enquiryType === null,
        );
        let referralEnquiry = allEnquiries?.filter(
          enq => enq?.enquiryType === 'REFERRAL_ENQUIRY',
        );
        saveThankYouDetails(enquiryIdArray);
        setIsLoader(true);
        const planRes = await getPlanDetails({
          enquiryId: enquiryIdArray?.enquiryId,
          selectionData: userSelectionData,
          countryProductId: pageDetailsData?.countryProductId,
          refUrl: pageDetailsData?.refUrl,
        });
        dispatch(planData(planRes));
        if (planRes?.fallback) {
          shouldShowFallbackPopup({
            enquiries: response?.enquiries,
            v2Quotes: planRes,
          });
        } else {
          let newPayButtonLabel = '';
          const {paidAmount, payableAmount} = planRes || {};
          const {value, unit} = payableAmount || {};
          if (paidAmount?.id !== 0 && value && unit && value !== '0') {
            newPayButtonLabel = `PAY ${unit} ${value}`;
          }
          dispatch(payButtonLabel(newPayButtonLabel));
          let referralPlanDetails = null;
          let referralPremium = null;
          if (referralEnquiry && referralEnquiry.length > 0) {
            referralPlanDetails = await callReferralPlan(
              referralPlanDetails,
              referralEnquiry,
            );
            referralPremium = getReferralPremium(referralPlanDetails);
          }
          const isNotEligibleReferral =
            pageDetailsData?.countryProductId === 2 &&
            typeof referralPlanDetails === 'object' &&
            referralPlanDetails !== null &&
            Object.keys(referralPlanDetails)?.length === 0;

          if (isNotEligibleReferral) {
            referralPremium = referralPlanDetails = null;
          }
          dispatch(
            referralDetails({
              referralPlanDetails: referralPlanDetails,
              referralPremium: referralPremium,
            }),
          );
          getAllPaymentGatewaysHandler();
        }
      } catch (e) {
        console.error('Error fetching plan details:', e);
      } finally {
        setIsLoader(false);
      }
    },
    [
      pageDetailsData,
      dispatch,
      setIsLoader,
      shouldShowFallbackPopup,
      saveThankYouDetails,
      callReferralPlan,
      getAllPaymentGatewaysHandler,
    ],
  );

  const callReferralPlan = useCallback(
    async (referralPlanDetails, referralEnquiry) => {
      referralPlanDetails = await Promise.all(
        referralEnquiry.map(async referralItem => {
          const referralPlanRes = await getPlanDetails({
            enquiryId: referralItem?.enquiryId,
            selectionData: referralItem?.userSelections?.[0],
            countryProductId: referralItem?.countryProductId,
            refUrl: pageDetailsData?.refUrl,
          });
          return referralPlanRes?.data;
        }),
      );
      referralPlanDetails = referralPlanDetails
        ? referralPlanDetails.reduce((acc, item) => {
            if (item && item.planId) {
              acc[item.planId] = item;
            }
            return acc;
          }, {})
        : null;
      return referralPlanDetails;
    },
    [pageDetailsData?.refUrl],
  );

  const saveThankYouDetails = useCallback(
    enquiryIdArray => {
      dispatch(
        pageDetails({
          enquiryId: enquiryIdArray?.enquiryId,
          countryProductId: enquiryIdArray?.countryProductId,
          refUrl: route?.params?.url,
          pbMatrixId: enquiryIdArray?.pbMatrixLeadId,
        }),
      );
      dispatch(parentEnquiries(enquiryIdArray));
    },
    [dispatch, route?.params?.url],
  );
  const getAllPaymentGatewaysHandler = useCallback(async () => {
    if (!plan || !parentEnquiriesData) {
      return;
    }
    try {
      const {planId, payableAmount} = plan || {};
      const {countryProductId, userId, utmSource} = parentEnquiriesData || {};
      const requestBody = {
        planIds: [planId],
        premium: payableAmount?.id,
        sourceId: Configs.sourceId,
        countryProductId,
        userId,
        utmSource,
        enquiryId: pageDetailsData?.enquiryId,
        deviceType: Platform.OS === 'ios' ? 4 : 3,
      };

      const paymentRes = await getPaymentGateways(
        requestBody,
        pageDetailsData?.refUrl,
        pageDetailsData?.enquiryId,
      );
      if (paymentRes) {
        const {paymentGateways = [], blockedReason = null} = paymentRes;
        dispatch(
          paymentGateway({
            blockedReason: blockedReason,
            paymentGateways: paymentGateways.filter(
              ({paymentGatewayId}) => paymentGatewayId !== 47,
            ),
          }),
        );
      }
    } catch (e) {
      console.error('Error fetching payment gateways:', e);
    }
  }, [
    plan,
    parentEnquiriesData,
    pageDetailsData?.enquiryId,
    pageDetailsData?.refUrl,
    dispatch,
  ]);

  const navigateToNext = async selectedPG => {
    const {enquiryId, countryProductId, refUrl} = pageDetailsData;
    try {
      let newPlanData = plan;
      if (!enquiryId) {
        return;
      }
      const isEmi = !!newPlanData?.isEmiAvailable;
      const paymentGatewayId =
        paymentGatewayData?.paymentGateways.length > 1
          ? paymentGatewayData?.paymentGateways?.find(
              avPG => Object.keys(selectedPG)?.[0] === avPG?.paymentGatewayName,
            )?.paymentGatewayId
          : paymentGatewayData?.paymentGateways?.[0]?.paymentGatewayId;

      const payload = {
        enquiryId: `${enquiryId}`,
        sourceId: `${Configs.sourceId}`,
        isEmi: isEmi.toString(),
        emiBankId: '',
        countryProductId: countryProductId,
        gateway: paymentGatewayId?.toString(),
        deviceType: Platform.OS === 'ios' ? '4' : '3',
      };
      const resetCookies = async () => {
        await CookieManager.flush();
        await CookieManager.clearAll();
      };
      setPaymentLoader(true);
      await resetCookies();
      const response = await createPaymentRequest(payload, refUrl);
      setPaymentLoader(false);
      if (response?.next?.type === 'REDIRECT') {
        const {
          next: {
            subType,
            config: {url},
          },
        } = response;
        if (subType === 'NEW_PAGE') {
          Linking.openURL(url);
        } else {
          AppNav.navigateToWebview(navigator, {
            url,
            countryProductId,
            enquiryId,
            parentKey:
              parentEnquiriesData?.cache?.enquiryId || route?.params?.parentKey,
            isHtml: false,
            isPaymentPageVisible: true,
          });
        }
      } else if (ValidationUtils.hasHTMLContent(response)) {
        AppNav.navigateToWebview(navigator, {
          url: response,
          countryProductId,
          enquiryId,
          parentKey:
            parentEnquiriesData?.cache?.enquiryId || route?.params?.parentKey,
          isHtml: true,
          isPaymentPageVisible: true,
        });
      }
    } catch (error) {
      setPaymentLoader(false);
      console.error('Error during payment request:', error);
    }
  };
  const setPaymentLoader = status => {
    dispatch(isPaymentLoading(status));
  };

  return isApiFailed ? (
    <NoDataFound />
  ) : (
    <ThankyouUI onRefreshHandler={init} navigateToNext={navigateToNext} />
  );
};
export default ThankYouPage;
