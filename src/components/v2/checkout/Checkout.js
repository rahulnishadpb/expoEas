import {
  AppState,
  Image,
  ImageBackground,
  Keyboard,
  Linking,
  Modal,
  Platform,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Payment_Booking_Url, TRAVEL_ADDON_PLAN} from '../../../utilities/Url';
import React, {useEffect, useMemo, useState} from 'react';
import _, {debounce} from 'lodash';
import {
  addOns,
  addTravelCrossSell,
  applyCoupon,
  checkoutEnquiry,
  checkoutReferralEnquiry,
  createPaymentRequest,
  deleteMaf,
  getCrossSell,
  getFilledFormPdfLink,
  getPaymentGateways,
  getPlans,
  getProposalFormData,
  getTermMaf,
  getViewQuotePdfLink,
  getpaymentLinkrequest,
  getsignedurl,
  referralStatus,
  removeReferal,
  vouchers,
} from './api/checkoutApiCall';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused, useNavigation} from '@react-navigation/native';

import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import PremiumBreakupCard from './premiumBreakupCard/PremiumBreakupCard';
import InputTextNonAnimate from './inputsType/inputTextNonAnimate/InputTextNonAnimateCheckout';
import DropdownCheckout from './inputsType/dropdown/DropdownCheckout';
import FilledButton from './buttons/FilledButton';
import CheckBoxCheckout from './inputsType/checkbox/CheckBoxCheckout';
import {checkoutScreen} from './Reducer';
import OutlineButton from './buttons/OutlineButton';
import Loader from '../../../common/v2/loader/Loader';
import { pick } from '@react-native-documents/picker';
import RenderHTML from 'react-native-render-html';
import ButtonWithStaticIconCheckout from '../../../common/v2/button/ButtonsCheckout';
import PaymentList from './paymentList/PaymentList';
import AppNav from '../../../../src/config/AppNav';
import BlockReasonBanner from './noteBanner/BlockReasonBanner';
import Configs from '../../../api/Configs';
import CookieManager from '@react-native-cookies/cookies';
import CustomRefreshText from '../../../common/customRefresh/CustomeRefresh';
import DigitalSignature from './digitalSignature/DigitalSignature';
import FallbackPopup from '../fallbackPopup/FallbackPopup';
import Icons from '../../../utilities/IconsV2';
import ImageCropPicker from 'react-native-image-crop-picker';
import InsurerPartnerBanner from './noteBanner/InsurerPartnerBanner';
import IntialHeader from '../header/IntialHeader';
import NoteBanner from './noteBanner/NoteBanner';
import ProposalForm from './proposalForm/ProposalForm';
import RNFS from '@dr.pogodin/react-native-fs';
import Strings from '../../../utilities/Strings';
import Timer from '../../../common/timer/Timer';
import ToolTip from '../../../common/tooltip/Tooltip';
import TravelAddon from './travelAddonReferral/TravelAddon';
import Upload from './upload/Upload';
import UploadDocuments from './upload/UploadDocuments';
import UtmParamsUtils from '../../../utilities/UtmParamsUtils';
import {WebEngageManager} from '../../../config/analytics/WebEngageManager';
import YellowBanner from './noteBanner/YellowBanner';
import createStyles from './style';
import getColors from '../../../utilities/Color';
import {uploadDocuments} from './captureScreen/api/captureScreenApiCall';
import URLUtils from '../../../utilities/URLUtils';
import StorageUtils from '../../../utilities/StorageUtils';
import ValidationUtils from '../../../utilities/ValidationUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import {COUNTRY_PRODUCT_IDS} from '../../../utilities/Constants';
import RouteKeys from '../../../utilities/keys/RouteKeys';

const tooltip = [
  'Signature should be done with black ink on white background.',
  'Image type should be JPG, JPEG or PNG.',
];
let promotionalFeild = {
  fieldId: 'promotional',
  fieldType: 'input',
  label: 'Promotional code',
  info: 'Promotional code',
  displayFormat: '',
  attributes: {
    keyboardType: 'default',
    required: false,
    disabled: false,
    placeholder: 'Promotional code',
    width: '100%',
    maxlength: 20,
  },
  validations: [
    // {
    //   type: 'required',
    //   errorMessage: 'Comment is required',
    // },
    // {
    //   type: 'regex',
    //   pattern: '^[a-zA-Z]+(\\s{0,1}[a-zA-Z ])*$',
    //   errorMessage: 'Comment is invalid',
    // },
  ],
  constraints: null,
};
function hasHTMLContent(data) {
  const htmlRegex = /<([A-Za-z][A-Za-z0-9]*)\b[^>]*>(.*?)<\/\1>/;
  return htmlRegex.test(data);
}

let hardCodedMessage = `Basis the information provided by you the
insurer would require additional information for
issuance of your policy. Our team will contact you.`;
const typeValuesObject = {
  STATIC_ADDON: 9,
  DELAY_PASS: 6,
};

const Checkout = ({...props}) => {
  const style = useMemo(() => createStyles(), []);
  const [v2Quotes, setV2Quotes] = useState(null);
  const [referralPlans, setReferralPlans] = useState(null);
  const [enquiryId, setEnquiryId] = useState(null);
  const [rediectUrl, setRediectUrl] = useState(null);
  const [crossSell, setCrossSell] = useState(null);
  const [crossSellOptions, setCrossSellOptions] = useState(null);
  const [nextEnquiryId, setNextEnquiryId] = useState(null);
  const [enquiries, setEnquiries] = useState(null);
  const [parentEnquiries, setParentEnquiries] = useState(null);
  const [referalEnquiry, setReferalEnquiry] = useState(null);
  const [enquiry, setEnquiry] = useState(null);
  const [selected, setSelected] = useState([]);
  const [CouponStatus, setCouponStatus] = useState(null);
  const [isShowAddon, setIsShowAddon] = useState(false);
  const [isLoader, setIsLoader] = useState(false);
  const [isCrossSellLoader, setIsCrossSellLoader] = useState({});
  const [isCrossSellErrorMsg, setIsCrossSellErrorMsg] = useState(null);
  const [isPaymentRequestLoader, setIsPaymentRequestLoader] = useState(false);
  const [isNoClaim, setIsNoClaim] = useState(false);
  const [isNoClaim2, setIsNoClaim2] = useState(false);
  const [whichTabVisible, setWhichTabVisible] = useState([]);
  const [availablePaymentGateways, setAvailablePaymentGateways] = useState([]);
  const [blockedReasonHtml, setBlockedReasonHtml] = useState(null);
  const states = useSelector(state => state.checkout);
  const queContainerStates = useSelector(state => state.quetion);
  const dispatch = useDispatch();
  const Colors = getColors();
  const isFocused = useIsFocused();
  const [selectedOption, setSelectedOption] = useState(null);
  const [referalDropdownSelectedOption, setisReferalDropdownSelectedOption] =
    useState(null);
  const [showPaymentsList, setshowPaymentsList] = useState(false);
  const [isKnowMoreModalVisible, setIsKnowMoreModalVisible] = useState(false);
  const [selectedPG, setSelectedPG] = useState(null);
  const [selectedPaymentgatwayObject, setSelectedPaymentgatwayObject] =
    useState({});
  const [countryProductId, setCountryProductId] = useState(null);
  const [checkoutFromPage, setCheckoutFromPage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [digitalSignCallFrom, setDigitalSignCallFrom] = useState(null);
  const [isToolTipShow, setIsToolTipShow] = useState(false);
  const [isUpdatedDocuments, setIsUpdatedDocuments] = useState(false);
  const [proposerFormData, setProposerFormData] = useState([]);
  const [isRequestSent, setIsRequestSent] = useState(null);
  const [previousDigitalSignImage, setPreviousDigitalSignImage] =
    useState(null);
  const [isAlreadyMafAvailabale, setisAlreadyMafAvailabale] = useState(false);
  const [isAlreadQuotationAvailabale, setisAlreadQuotationAvailabale] =
    useState(false);
  const [validFirstKeyName, setValidFirstKeyName] =
    useState('Critical Details');
  const [validFirstKeyData, setValidFirstKeyData] = useState(null);
  const [state, setState] = useState({
    isPaymentRequest: false,
  });
  const [multipleDocumentUploaderRes, setMultipleDocumentUploaderRes] =
    useState(null);
  const [
    multipleDocumentUploaderisModalVisible,
    setMultipleDocumentUploaderIsModalVisible,
  ] = useState(false);
  const [multipleDocumentIstErrorState, setMultipleDocumentIsErrorState] =
    useState(null);
  const [isUploadDocumentError, setIsUploadDocumentError] = useState(false);
  const [isUploadDocumentErrorMsg, setIsUploadDocumentErrorMsg] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [error, setError] = useState(null);

  const modalvisibleHandler = () => {
    setMultipleDocumentUploaderIsModalVisible(
      !multipleDocumentUploaderisModalVisible,
    );
    enquiryDocumentHandler();
  };
  const [startTimer, setStartTimer] = useState(false);
  const [resetTimer, setResetTimer] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [draggingText, setDraggingText] = useState('');
  const [addOnIsLoading, setAddOnIsLoading] = useState(false);

  const [appStateVisible, setAppStateVisible] = useState(AppState.currentState);
  const [isPaymentButtonDisabled, setIsPaymentButtonDisabled] = useState(false);
  const [isReferralRequestButtonVisible, setIsReferralRequestButtonVisible] =
    useState(false);
  const [orderId, setOrderId] = useState(null);
  const [isFallbackVisible, setIsFallbackVisible] = useState(false);
  const [fallbackObject, setFallbackObject] = useState(null);
  const [shouldOpenWebview, setShouldOpenWebview] = useState(false);

  const isPlanTermHayah =
    v2Quotes?.planId == 2360 &&
    countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5;

  const resetState = async () => {
    setV2Quotes(null);
    setReferralPlans(null);
    setEnquiryId(null);
    setRediectUrl(null);
    setCrossSell(null);
    setCrossSellOptions(null);
    setNextEnquiryId(null);
    setEnquiries(null);
    setParentEnquiries(null);
    setReferalEnquiry(null);
    setEnquiry(null);
    setSelected([]);
    setCouponStatus(null);
    setIsShowAddon(false);
    setIsLoader(false);
    setIsCrossSellLoader({});
    setIsCrossSellErrorMsg(null);
    setIsPaymentRequestLoader(false);
    setIsNoClaim(false);
    setIsNoClaim2(false);
    setWhichTabVisible([]);
    setAvailablePaymentGateways([]);
    setBlockedReasonHtml(null);
    setSelectedOption(null);
    setisReferalDropdownSelectedOption(null);
    setshowPaymentsList(false);
    setIsKnowMoreModalVisible(false);
    setSelectedPG(null);
    setSelectedPaymentgatwayObject({});
    setCountryProductId(null);
    setCheckoutFromPage(null);
    setModalVisible(false);
    setDigitalSignCallFrom(null);
    setIsToolTipShow(false);
    setIsUpdatedDocuments(false);
    setProposerFormData([]);
    setIsRequestSent(null);
    setPreviousDigitalSignImage(null);
    setisAlreadyMafAvailabale(false);
    setisAlreadQuotationAvailabale(false);
    setValidFirstKeyName('Critical Details');
    setValidFirstKeyData(null);
    setState({isPaymentRequest: false});
    setMultipleDocumentUploaderRes(null);
    setMultipleDocumentUploaderIsModalVisible(false);
    setMultipleDocumentIsErrorState(null);
    setIsUploadDocumentError(false);
    setIsUploadDocumentErrorMsg('');
    setFlightNumber('');
    setError(null);
    setStartTimer(false);
    setResetTimer(false);
    setRefreshing(false);
    setDraggingText('');
    setAddOnIsLoading(false);
    setIsPaymentButtonDisabled(false);
    setIsReferralRequestButtonVisible(false);
    setOrderId(null);
    setIsFallbackVisible(false);
    setFallbackObject(null);
    setShouldOpenWebview(false);
  };

  useEffect(() => {
    return () => {
      resetState();
    };
  }, []);

  useEffect(() => {
    let isPaymentButtonDisabled = !!(+countryProductId === 3 &&
    v2Quotes?.isPaymentEnabled
      ? !isNoClaim || !isNoClaim2
      : !isNoClaim);
    if (blockedReasonHtml) {
      isPaymentButtonDisabled = true;
    }
    setIsPaymentButtonDisabled(isPaymentButtonDisabled);
  }, [isNoClaim, isNoClaim2, v2Quotes, countryProductId, blockedReasonHtml]);
  useEffect(() => {
    const isReferralRequestButtonVisible =
      countryProductId === 3
        ? !orderId && v2Quotes?.referral?.isReferral
        : false;
    setIsReferralRequestButtonVisible(isReferralRequestButtonVisible);
  }, [v2Quotes, countryProductId, orderId]);
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => {
      subscription.remove();
    };
  }, [AppState.currentState]);
  useEffect(() => {
    let selectedPaymentgatwayObject = (
      availablePaymentGateways.length > 1 && selectedPG
        ? availablePaymentGateways
        : []
    ).find(avPG => Object.keys(selectedPG)[0] == avPG.paymentGatewayName);
    selectedPaymentgatwayObject &&
      selectedPG &&
      setSelectedPaymentgatwayObject(selectedPaymentgatwayObject);
  }, [selectedPG, availablePaymentGateways]);

  const handleAppStateChange = nextAppState => {
    setAppStateVisible(nextAppState);
    if (nextAppState === 'active') {
      // Trigger refresh logic here
      onRefresh();
    }
  };
  const onRefresh = () => {
    setDraggingText('Refreshing...');
    if (enquiryId) {
      setRefreshing(true);
      let requestJson = {
        method: 'POST',
        url: `${Configs.BASE_URL}/user/enquiries`,
        body: {
          enquiryIds: [enquiryId],
        },
        refererUrl: rediectUrl,
        newCountryProductId: countryProductId,
      };
      let {method, url, body, refererUrl, newCountryProductId} = requestJson;
      
      checkoutEnquiry(method, url, body, refererUrl, newCountryProductId)
        .then(res => {
          console.log(countryProductId, 'refresh');
          if (res) {
            setEnquiries(res);
            updateMaf();

            setDraggingText('Refreshed!');
            setTimeout(() => {
              setRefreshing(false);
            }, 1000);
          }
        })
        .catch(err => {
          setDraggingText('Unable to Refresh.');
          setTimeout(() => {
            setRefreshing(false);
          }, 1000);
          return err;
        });
    }
  };

  const navigation = useNavigation();

  useEffect(() => {
    setModalVisible(false);
  }, [isFocused]);

  useEffect(() => {
    console.log(enquiries, 'newTempEnquiries');

    if (
      isFocused &&
      props.route.params.newUpdatedKeyEnquiries &&
      enquiries &&
      enquiries.enquiries
    ) {
      let newTempEnquiries = {
        ...enquiries,
        enquiries: [
          ...enquiries.enquiries.map(singleEnquiries => {
            if (singleEnquiries.enquiryType == 'PARENT_ENQUIRY') {
              return {
                ...singleEnquiries,
                ...props.route.params.newUpdatedKeyEnquiries,
              };
            } else {
              return singleEnquiries;
            }
          }),
        ],
      };
      setEnquiries(newTempEnquiries);
    }
  }, [isFocused, props?.route?.params?.newUpdatedKeyEnquiries]);

  useEffect(() => {
    (() => {
      if (isFocused) {
        try {
          let storedEnquiryId = StorageUtils.getDataFromStorage(
            StorageKeys.ENQUIRY_ID,
          );
          let storedCountryProductId = StorageUtils.getCountryProductId();
          let utm_params =
            StorageUtils.getDataFromStorage(StorageKeys.UTM_PARAMS) || null;
          let newRefererurl = null;
          let newEnquiryId = null;
          let newCountryProductId = null;

          // Check if orderId exists in utm_params - if so, open checkout in webview
          if (
            utm_params &&
            typeof utm_params == 'object' &&
            'orderId' in utm_params
          ) {
            setOrderId(utm_params['orderId']);
            
            // If opened via deep link with orderId, redirect to webview
            if (props?.route?.params?.url) {
              setShouldOpenWebview(true);
              const webviewUrl = props?.route?.params?.url;
              const countryProdId = storedCountryProductId || props?.route?.params?.countryProductId;
              
              // Navigate to webview with checkout URL containing orderId
              AppNav.navigateToWebview(navigation, {
                url: webviewUrl,
                countryProductId: countryProdId,
                enquiryId: storedEnquiryId || props?.route?.params?.enquiryId,
                isHtml: false,
                from: 'checkout_deeplink_orderId',
              });
              return;
            }
          }
          if (props?.route?.params?.url) {
            newRefererurl = props?.route?.params?.url;
          }
          if (storedCountryProductId && storedCountryProductId != 17) {
            newCountryProductId = storedCountryProductId;
          } else if (props?.route?.params?.countryProductId) {
            StorageUtils.saveDataToStorage(
              StorageKeys.COUNTRYPRODUCT_ID,
              props?.route?.params?.countryProductId,
            );
            newCountryProductId = props?.route?.params?.countryProductId;
          }

          if (storedEnquiryId) {
            newEnquiryId = storedEnquiryId;
          } else if (props?.route?.params?.enquiryId) {
            StorageUtils.saveDataToStorage(
              StorageKeys.ENQUIRY_ID,
              props?.route?.params?.enquiryId,
            );
            newEnquiryId = props?.route?.params?.enquiryId;
          }
          if (newCountryProductId) {
            setCountryProductId(newCountryProductId);
          }
          if (newEnquiryId) {
            setEnquiryId(newEnquiryId);
          }
          if (newRefererurl) {
            setRediectUrl(newRefererurl);
          }
          if (props?.route?.params?.from) {
            setCheckoutFromPage(props?.route?.params?.from);
          }
        } catch (error) {
          console.log(error, 'error');
          return error;
        }
      }
    })();
  }, [isFocused, props?.route?.params?.countryProductId]);

  useEffect(() => {
    if (parentEnquiries) {
      AnalyticsManagerV2()
        .then(res => {
          res.CheckoutView({
            country_product_id: parentEnquiries?.countryProductId,
            utm_medium: parentEnquiries?.utmMedium,
            source_id: parentEnquiries?.sourceId?.id,
            utm_source: parentEnquiries?.utmSource,
            utm_campaign: parentEnquiries?.utmCampaign,
            device_id: parentEnquiries?.deviceId,
            lead_id: parentEnquiries?.pbMatrixLeadId,
            parent_lead_id: parentEnquiries?.pbMatrixLeadId,
            enquiry_id: parentEnquiries?.enquiryId,
          });
        })
        .catch(err => {
          console.log(err, 'err at CheckoutView in Checkout.js');
        });
    }
  }, [parentEnquiries]);

  useEffect(() => {
    if (enquiryId && countryProductId && rediectUrl) {
      getEnquiries();
      [2, 3, 6].includes(+countryProductId) &&
        setValidFirstKeyName('Proposer Details');
      [5].includes(+countryProductId) &&
        setValidFirstKeyName('Insured Member Details');
    }
  }, [enquiryId, countryProductId, rediectUrl]);
  useEffect(() => {
    isFocused && enquiries && proposerFormHandler();
  }, [isFocused, enquiries]);
  useEffect(() => {
    if (enquiries) {
      dispatch(
        checkoutScreen({
          enquiries: enquiries,
        }),
      );
    }
  }, [enquiries]);

  useEffect(() => {
    if (parentEnquiries) {
      getSignedUrlHandler();

      // If isClaimMade.id == 1.Means no need to click on checkbox ,So set value true defalut
      countryProductId == 1 &&
        setIsNoClaim(parentEnquiries?.isClaimMade?.id == 1);
      countryProductId == 6 && setIsNoClaim(true);
      countryProductId == 30 && setIsNoClaim(true);
      countryProductId == 5 && setIsNoClaim(true);
      countryProductId == 4 && setIsNoClaim(true);
      setCriticalDetailsHandler();
    }
  }, [parentEnquiries]);
  useEffect(() => {
    if (parentEnquiries && v2Quotes) {
      updateMaf();
    }
  }, [parentEnquiries, v2Quotes]);

  const updateMaf = () => {
    if (parentEnquiries && v2Quotes) {
      if (
        !!parentEnquiries?.[
          `${v2Quotes?.providerId}signedMedicalApplicationUrls`
        ]?.[0]?.url
      ) {
        setisAlreadyMafAvailabale(
          !!parentEnquiries?.[
            `${v2Quotes?.providerId}signedMedicalApplicationUrls`
          ]?.[0]?.url,
        );
      } else if (parentEnquiries?.['medicalApplicationUrls']?.[0]?.url) {
        setisAlreadyMafAvailabale(
          !!parentEnquiries?.['medicalApplicationUrls']?.[0]?.url,
        );
      } else if (
        !!parentEnquiries?.[`${v2Quotes?.planId}medicalApplicationUrls`]?.[0]
          ?.url
      ) {
        setisAlreadyMafAvailabale(
          !!parentEnquiries?.[`${v2Quotes?.planId}medicalApplicationUrls`]?.[0]
            ?.url,
        );
      } else {
        setisAlreadyMafAvailabale(false);
      }

      if (
        !!parentEnquiries?.[`${v2Quotes?.providerId}digitalSignedQuotationUrls`]
      ) {
        setisAlreadQuotationAvailabale(
          !!parentEnquiries?.[
            `${v2Quotes?.providerId}digitalSignedQuotationUrls`
          ],
        );
      } else if (
        !!parentEnquiries?.[
          `${v2Quotes?.providerId}manuallySignedQuotationUrls`
        ]
      ) {
        setisAlreadQuotationAvailabale(
          !!parentEnquiries?.[
            `${v2Quotes?.providerId}manuallySignedQuotationUrls`
          ],
        );
      } else {
        setisAlreadQuotationAvailabale(false);
      }
    }
  };

  useEffect(() => {
    if (
      v2Quotes &&
      !('data' in v2Quotes) &&
      enquiryId &&
      (!('fallback' in v2Quotes) ||
        (v2Quotes.fallback.type === 'POPUP' &&
          v2Quotes.fallback.subType === 'PREMIUM_CHANGE_INTIMATION'))
    ) {
      paymentsGatewaysHandler();
    }
  }, [v2Quotes, enquiryId]);

  useEffect(() => {
    if (isFocused) {
      setIsLoader(true);
      if (enquiries && enquiryId && rediectUrl && v2Quotes) {
        dispatch(
          checkoutScreen({
            enquiryId: enquiryId,
            refererurl: rediectUrl,
            enquiries: enquiries,
            v2Quotes: v2Quotes,
          }),
        );
        if (countryProductId) {
          setIsLoader(false);
        }
      }
    }
  }, [isFocused, enquiries, enquiry, enquiryId, rediectUrl, v2Quotes]);

  useEffect(() => {
    if (parentEnquiries && countryProductId == 1 && enquiryId) {
      let tempObj = {
        enquiryId,
        ...(parentEnquiries?.drivingLicenseUrls && {
          drivingLicenseUrls: parentEnquiries?.drivingLicenseUrls,
        }),
        ...(parentEnquiries?.emiratesIdUrls && {
          emiratesIdUrls: parentEnquiries?.emiratesIdUrls,
        }),
        ...(parentEnquiries?.mulkiyaUrls && {
          mulkiyaUrls: parentEnquiries?.mulkiyaUrls,
        }),
      };

      setMultipleDocumentUploaderRes(tempObj);
    }
  }, [parentEnquiries, enquiryId]);

  useEffect(() => {
    if (enquiries && countryProductId !== 17) {
      const newReferralsEnquiry = {};
      let parentEnquiries = null;
      let flightNumber = null;

      enquiries?.enquiries?.forEach(subEnquiry => {
        if (subEnquiry.flightNumber && !flightNumber) {
          flightNumber = subEnquiry.flightNumber;
        }

        const isReferral = subEnquiry.enquiryType === 'REFERRAL_ENQUIRY';
        const isParent = subEnquiry.enquiryType === 'PARENT_ENQUIRY';

        if (isReferral) {
          newReferralsEnquiry[subEnquiry.enquiryId] = subEnquiry;
        } else if (isParent) {
          parentEnquiries = subEnquiry;
        }

        const body = isReferral
          ? {
              enquiries: subEnquiry,
              planId: subEnquiry?.userSelections?.[0]?.planId,
            }
          : {enquiries: subEnquiry};

        getCarPlansV2Handler(body);
      });

      setFlightNumber(flightNumber);
      setParentEnquiries(parentEnquiries);
      setReferalEnquiry(newReferralsEnquiry);
    }
  }, [enquiries, countryProductId]);

  useEffect(() => {
    enquiries &&
      v2Quotes &&
      (enquiries.fallback || v2Quotes.fallback || v2Quotes.next) &&
      shouldShowFallbackPopup({enquiries, v2Quotes, hardCodedMessage});
  }, [enquiries, v2Quotes]);

  const reportPaymentLinkRequestHandler = () => {
    if (enquiryId && rediectUrl) {
      let params = {enquiryId};
      getpaymentLinkrequest(params, rediectUrl)
        .then(res => {
          setIsRequestSent(res);
          return res;
        })
        .catch(err => {
          return err;
        });
    }
  };

  const getEnquiries = () => {
    let nextJsonUrl = {
      method: 'POST',
      url: `${Configs.BASE_URL}/user/enquiries`,
    };
    let nextJsonUrlBody = {
      enquiryIds: [enquiryId],
    };
    checkoutEnquiry(
      nextJsonUrl.method,
      nextJsonUrl.url,
      nextJsonUrlBody,
      rediectUrl,
      countryProductId,
    )
      .then(res => {
        if (res?.enquiries) {
          setEnquiries(res);
        }
        if(res?.fallback){
          URLUtils.validateFallbackRedirection(navigation, res?.fallback);
        }
      })
      .catch(err => {
        setAddOnIsLoading(false);
        console.log('error at enquiry');
        return err;
      });
  };
  const getEnquiry = () => {
    let nextJsonUrl = {
      method: 'POST',
      url: `${Configs.BASE_URL}/user/enquiry`,
    };

    let nextJsonUrlBody = {
      name: parentEnquiries?.name,
      mobileNumber: parentEnquiries?.mobileNumber,
      email: parentEnquiries?.email,
      sourceId: Configs.sourceId,
      countryProductId: parentEnquiries?.countryProductId,
      visitId: parentEnquiries?.visitId,
      utmSource: 'HomeOnMotor',
      utmMedium: '',
      utmTerm: '',
      utmCampaign: '',
      parentEnquiryId: enquiryId,
      city: parentEnquiries?.city?.id || null,
      selections: [
        {
          cover: referalDropdownSelectedOption?.id,
          paymentFrequencyId:
            referalDropdownSelectedOption?.paymentFrequency?.id,
          planId: referalDropdownSelectedOption?.planId,
          supplierId: referalDropdownSelectedOption?.providerId,
        },
      ],
      isWhatsappEnabled: parentEnquiries.isWhatsappEnabled,
      // cachedEnquiryId: enquiryId,
    };
    checkoutEnquiry(
      nextJsonUrl.method,
      nextJsonUrl.url,
      nextJsonUrlBody,
      rediectUrl,
      referalEnquiry?.countryProductId || '14',
    )
      .then(res => {
        if (res) {
          setNextEnquiryId(res.enquiryId);
          setEnquiry(res);
          setSelectedOption({...referalDropdownSelectedOption, isActive: true});
          setisReferalDropdownSelectedOption({
            ...referalDropdownSelectedOption,
            isActive: true,
          });
          getEnquiries();
        }
      })
      .catch(err => err);
  };
  const postReferralEnquiry = async (
    referralEnquiries,
    referralPlans,
    typeValue,
  ) => {
    try {
      const body = {
        name: referralEnquiries?.name,
        mobileNumber: referralEnquiries?.mobileNumber,
        email: referralEnquiries?.email,
        sourceId: Configs.sourceId,
        countryProductId: referralEnquiries?.countryProductId,
        visitId: referralEnquiries?.visitId,
        utmSource: referralEnquiries?.utmSource ?? '',
        utmMedium: referralEnquiries?.utmMedium ?? '',
        utmTerm: referralEnquiries?.utmTerm ?? '',
        utmCampaign: referralEnquiries?.utmCampaign ?? '',
        parentEnquiryId: referralEnquiries?.enquiryId,
        homeCountry: referralEnquiries?.homeCountry?.id,
        travelOrigin: referralEnquiries?.travelOrigin?.id,
        destinationCountries: [
          ...referralEnquiries?.destinationCountries.map(
            destinationCountry => destinationCountry.id,
          ),
        ],
        fromCountry: referralEnquiries?.fromCountry?.id,
        travelStartDate: referralEnquiries?.travelStartDate,
        travelEndDate: referralEnquiries?.travelEndDate,
        selections: [
          {
            cover: referralPlans?.selection?.cover,
            paymentFrequencyId: referralPlans?.selection?.paymentFrequencyId,
            planId: referralPlans?.selection?.planId,
            supplierId: referralPlans?.selection?.supplierId,
          },
        ],
        isWhatsappEnabled: referralEnquiries.isWhatsappEnabled,
        cachedEnquiryId: referralEnquiries?.enquiryId,
      };
      if (flightNumber && typeValue === 6) {
        body['flightNumber'] = flightNumber;
      }
      // This line clears the cached 'nextEnquiryId' to prevent conflicts caused by reusing an already-generated enquiryId.
      // Context:
      // - When a user navigates back and re-triggers the API call for generating an enquiryId, the previously cached
      //   'nextEnquiryId' can lead to issues depending on the type of enquiry:
      //     1. **Travel Enquiry (`enquiry?type=2`)**:
      //        - Including an existing enquiryId in the payload causes an internal server error.
      //        - Clearing the cached 'nextEnquiryId' ensures a fresh API call generates a new enquiryId without conflict.
      //     2. **Bike Enquiry (`v2/enquiry?type`)**:
      //        - This request requires the `enquiryId` in the payload to proceed correctly.
      //        - Clearing the cache here avoids potential conflicts with stale data.
      // Resolution:
      // - By removing 'nextEnquiryId' from the cache on checkout, we ensure that the system always uses fresh data
      //   and avoids API call conflicts caused by stale or redundant enquiryId values.
      // - This approach handles different enquiry scenarios (travel and bike) in a consistent and error-free manner.
      StorageUtils.removeDataFromStorage(StorageKeys.NEXTENQUIRY_ID);
      const methodOption = {
        method: 'POST',
        url: `${Configs.BASE_URL}/user/v2/enquiry?type=${typeValue}&prequoteStep=1`,
        enquiryId: referralEnquiries?.enquiryId,
        body,
      };
      const responsEnquiries = await checkoutReferralEnquiry(
        methodOption,
        rediectUrl,
        referralEnquiries?.countryProductId || '14',
      );
      await getCarPlansV2Handler({
        enquiries: referralEnquiries,
        planId: referralPlans?.planId,
        enquiryId: responsEnquiries.enquiryId,
      });
      setIsCrossSellLoader(prevState => ({
        ...prevState,
        [referralPlans?.planId]: false,
      }));
    } catch (error) {
      referralPlans?.planId &&
        setIsCrossSellLoader(prevState => ({
          ...prevState,
          [referralPlans?.planId]: false,
        }));

      console.log(error, 'error');
    }
  };

  const policywordingHandle = () => {
    let url = v2Quotes?.tncDocUrl;
    Linking.canOpenURL(url)
      .then(res => {
        Linking.openURL(url);
      })
      .catch(err => {
        console.log(err);
      });
  };

  const loadTermMaf = async (planId, enqId) => {
    try {
      const filledFormPdf = await getTermMaf(rediectUrl, enqId, orderId);
      if (filledFormPdf?.message) {
        setError(filledFormPdf?.error || filledFormPdf?.message);
      }
      if (filledFormPdf?.docId) {
        let _updateEnquiry = enquiries?.enquiries?.map(item => {
          return {
            ...item,
            [`${planId}medicalApplicationUrls`]: [
              {
                fileName: 'file.pdf',
                url: filledFormPdf?.docId,
              },
            ],
          };
        });
        setEnquiries({enquiries: _updateEnquiry});
      }
    } catch (error) {
      console.log('error in loadTermMaf', error);
      if (error?.message) {
        setError(error?.error || error?.message);
      }
    }
  };

  const getCarPlansV2Handler = async ({
    enquiries = null,
    planId = null,
    enquiryId = null,
  }) => {
    try {
      const body = {
        enquiryId: planId && enquiryId ? enquiryId : enquiries?.enquiryId,
        ...(orderId && {orderId: orderId}),
        ...(planId && {planId: planId}),
      };
      const url = planId
        ? TRAVEL_ADDON_PLAN
        : enquiries?.userSelections?.[0].url;

      !planId && setIsLoader(true);
      const responsePlans = await getPlans(
        url,
        body,
        body?.enquiryId,
        rediectUrl,
      );

      if (responsePlans) {
        const finalResponsePlans = responsePlans?.data || responsePlans;
        if (finalResponsePlans) {
          if (planId) {
            setReferralPlans(prevState => ({
              ...prevState,
              [planId]: {...finalResponsePlans, enquiryId: body.enquiryId},
            }));
          } else {
            console.log('finalResponsePlans1111111', finalResponsePlans);
            setError(null);
            const isTermHayah =
              finalResponsePlans?.planId == 2360 &&
              countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_5;
            if (
              isTermHayah &&
              !enquiries?.[
                `${finalResponsePlans?.planId}medicalApplicationUrls`
              ]?.[0]?.url
            ) {
              loadTermMaf(finalResponsePlans?.planId, body.enquiryId);
            }
            setV2Quotes(finalResponsePlans);
            setIsLoader(false);
          }
        }
      }
      return responsePlans;
    } catch (error) {
      setIsCrossSellLoader(prevState => ({
        ...prevState,
        [planId]: false,
      }));
      setIsLoader(false);
      setAddOnIsLoading(false);
      console.log(error, 'Error >>');
      return error;
    }
  };

  const removeAddOnsHandler = async (enquiryId, planId) => {
    try {
      const responseRemoveAddOns = await removeReferal(
        {isActive: 0},
        enquiryId,
        rediectUrl,
      );
      let newReferralPlans = {...referralPlans};
      delete newReferralPlans[planId];

      setReferralPlans(newReferralPlans);
    } catch (error) {
      console.log(error);
    }
  };

  const addOnsHandler = (addOn, addAddn) => {
    setAddOnIsLoading(true);

    let addOnsArr = [
      ...v2Quotes?.addons?.filter(singleAddon => !singleAddon.is_included),
    ];
    let addOnsArrTemp = [];

    addOnsArrTemp = addOnsArr.map(singleAddon => {
      if (singleAddon.id == addOn.id) {
        return {
          ...singleAddon,
          is_selected: !singleAddon.is_selected,
        };
      } else return {...singleAddon};
    });

    addOnsArrTemp = addOnsArrTemp
      ?.filter(singleAddon => singleAddon.is_selected)
      .map(singleAddon => {
        return {
          addOnId: singleAddon.id,
          cover: singleAddon?.cover || null,
          term: singleAddon?.term || null,
        };
      });

    let nextJsonUrlBody = {
      enquiryId: enquiryId,
      addOns: addOnsArrTemp,
    };

    addOns(nextJsonUrlBody, rediectUrl)
      .then(res => {
        // setIsLoader(false);
        getEnquiries();
      })
      .catch(err => {
        setIsLoader(false);
        setAddOnIsLoading(false);
        console.log(err, 'error');
        return err;
      });
  };
  const proposerFormHandler = async () => {
    try {
      const newProposerData = [...proposerFormData];
      
      if (enquiries && enquiries?.enquiries?.length > 0) {
        const promises = enquiries.enquiries.map(async singleEnquiries => {
          try {
            const res = await getProposalFormData(singleEnquiries.enquiryId, rediectUrl);
            
            const exists = newProposerData.find(
              singleProposerData => singleProposerData.userDetail == res.userDetail
            );
            
            if (!exists) {
              newProposerData.push(res);
            }
            
            return res;
          } catch (err) {
            setAddOnIsLoading(false);
            throw err;
          }
        });
        
        const resolvedResults = await Promise.all(promises);
        setProposerFormData(resolvedResults);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const RenderSelected = ({addOn, ...props}) => {
    if (addOn.premium > 0) {
      return (
        <View style={style.RecommendedAddOnsTextBtn1}>
          <View style={{width: '70%'}}>
            {addOn.name && (
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '700',
                  color: Colors.V2_Text,
                }}>
                {addOn.name}
              </Text>
            )}
            {addOn.coverText && (
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '600',
                  marginTop: 3,
                  color: Colors.V2_Text,
                }}>
                {addOn.coverText && addOn.coverText.length > 50
                  ? `${addOn.coverText.slice(0, 50)}`
                  : addOn.coverText}
              </Text>
            )}
          </View>
          <View style={{width: '30%'}}>
            <OutlineButton
              onPress={() => addOnsHandler(addOn, true)}
              type={addOn.is_selected ? 'success' : 'danger'}>
              {addOn.is_selected ? (
                <View>
                  <Text
                    style={{
                      color: Colors.GREEN,
                      alignItems: 'center',
                      fontSize: 14,
                      paddingVertical: '10%',
                    }}>
                    {`✓ AED ${addOn.premium}`}
                  </Text>
                </View>
              ) : (
                <View>
                  <Text
                    style={{
                      color: Colors.ORANGE,
                      alignItems: 'center',
                      fontSize: 14,
                      paddingVertical: '10%',
                    }}>
                    + {`AED ${addOn.premium}`}
                  </Text>
                </View>
              )}
            </OutlineButton>
          </View>
        </View>
      );
    }
  };
  const getVouchersHandler = () => {
    let nextJsonUrlBody = {
      enquiryId: enquiryId,
    };
    vouchers(nextJsonUrlBody, rediectUrl)
      .then(res => res)
      .catch(err => err);
  };
  const getCrossSellHandler = () => {
    // let nextJsonUrlBody = {
    //   enquiryId: enquiryId,
    // };
    const limitPlans = [];
    getCrossSell(rediectUrl)
      .then(res => {
        console.log(res, 'RESS >>>>>>>');
        setCrossSell(res);
        let tempOptions = res?.quotes?.map((quote, i) => {
          limitPlans.push({
            ...quote,
            name: `Contents cover AED ${quote.limits[0].value}`,
            id: quote.limits[0].id,
          });
          return {
            ...quote,
            name: `Contents cover AED ${quote.limits[0].value}`,
            id: quote.limits[0].id,
          };
        });
        setCrossSellOptions(tempOptions);
      })

      .catch(err => console.log(err, 'res >>'));
  };

  const addCrossSellTravelHandler = debounce(
    async ({enquiryId, planId, typeValue}) => {
      setIsCrossSellErrorMsg('');
      try {
        const body = {
          enquiryId: enquiryId,
          planId: planId,
        };
        setIsCrossSellLoader(prevState => ({
          ...prevState,
          [planId]: true,
        }));
        const crossSellResponse = await addTravelCrossSell(body, rediectUrl);
        const message = crossSellResponse?.message;
        const quotes = crossSellResponse?.[0]?.quotes?.[0];
        if (!quotes) {
          setIsCrossSellErrorMsg(message);
          throw new Error(message);
        }
        const responseEnquiries = await postReferralEnquiry(
          parentEnquiries,
          quotes,
          typeValue,
        );
      } catch (error) {
        setIsCrossSellLoader(prevState => ({
          ...prevState,
          [planId]: false,
        }));
        console.log(error, 'err');
      }
    },
    [1000],
  );
  const applyCouponHandler = couponCode => {
    let nextJsonUrlBody = {
      couponCode: couponCode,
      enquiryId: enquiryId,
      repairTypeId: v2Quotes?.repairTypeId,
    };
    Keyboard.dismiss();
    applyCoupon(nextJsonUrlBody, rediectUrl)
      .then(res => {
        if (couponCode == null) {
          setCouponStatus(null);
        } else {
          setCouponStatus({
            isError: !res.success,
            code: 'VALID_INPUT',
            message: res.message,
          });
        }

        getEnquiries();
        console.log(res);

        return res;
      })
      .catch(err => {
        setCouponStatus({...err?.response?.data});
      });
  };
  const paymentsGatewaysHandler = () => {
    let nextJsonUrlBody = {
      planIds: [parentEnquiries?.planId],
      premium: v2Quotes?.payableAmount?.id,
      sourceId: Configs.sourceId,
      countryProductId: +countryProductId,
      userId: parentEnquiries?.userId,
      utmSource: parentEnquiries?.utmSource,
      enquiryId: enquiryId,
      ...(orderId && {orderId: orderId}),
      deviceType: Platform.OS === 'ios' ? 4 : 3,
    };
    getPaymentGateways(nextJsonUrlBody, rediectUrl, enquiryId)
      .then(response => {
        const {
          paymentGateways: totalPaymentGateways = [],
          blockedReason = null,
        } = response;
        if (blockedReason) {
          setBlockedReasonHtml(blockedReason);
        } else {
          setBlockedReasonHtml(null);
        }
        setAddOnIsLoading(false);
        let newAvailablePaymentGateways = totalPaymentGateways.filter(
          availablePaymentGateway => {
            // TODO: hiding apple pay for now "availablePaymentGateway.paymentGatewayId !== 47" .This check should be remove in future as soon as SDK integrated.

            if (
              availablePaymentGateway.paymentGatewayId == 33 &&
              availablePaymentGateway.paymentGatewayId !== 47 &&
              enquiries.enquiries?.[enquiries.enquiries.length - 1]
                ?.isTabbyBlackListed == 0
            ) {
              return availablePaymentGateway;
            } else if (
              availablePaymentGateway.paymentGatewayId !== 47 &&
              availablePaymentGateway.paymentGatewayId !== 33
            ) {
              return availablePaymentGateway;
            }
          },
        );
        setIsLoader(false);
        setAvailablePaymentGateways(newAvailablePaymentGateways);
      })
      .catch(err => {
        setAddOnIsLoading(false);
        console.log(err);
        return err;
      });
  };
  const removeButtonHandler = () => {
    dispatch(
      checkoutScreen({
        [promotionalFeild.fieldId]: '',
      }),
    );
    // setCouponStatus(null)
    applyCouponHandler(null);
  };
  const referralHandler = isActive => {
    let body = null;
    if (isActive && referalEnquiry?.enquiryId) {
      body = {
        isActive: 0,
      };
      referralStatus(referalEnquiry?.enquiryId, body, rediectUrl)
        .then(res => {
          setisReferalDropdownSelectedOption({
            ...referalDropdownSelectedOption,
            isActive: false,
          });
          getEnquiries();
        })
        .catch(err => err);
    } else {
      +countryProductId !== 3 && +countryProductId !== 2 && getEnquiry();
    }
  };
  const handleSelect = option => {
    let selectedPlan = selectedOption;
    if (
      selectedPlan &&
      selectedOption &&
      selectedOption.selection &&
      option.id == selectedPlan.id
    ) {
      option = {...option, isActive: true};
    } else {
      option = {...option, isActive: false};
    }
    setisReferalDropdownSelectedOption(option);
    // setSelectedOption(option);
  };
  const paymentHanlder = async () => {
    if (availablePaymentGateways.length > 1) {
      if (showPaymentsList) {
        await navigateToNext();
      } else setshowPaymentsList(true);
    } else {
      await navigateToNext();
    }
    const resWeb = WebEngageManager();
    const paramsData = {
      page_url: rediectUrl,
    };
    resWeb.CheckoutStarted(paramsData);
    resWeb.CheckoutStarted();
  };

  const submit = () => {
    setState({...state, isPaymentRequest: true});
  };

  const KnowMoreModalHandler = () => {
    setIsKnowMoreModalVisible(!isKnowMoreModalVisible);
  };
  const renderKnowMoreModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent={true}
        visible={isKnowMoreModalVisible}
        onRequestClose={() => {
          KnowMoreModalHandler();
        }}>
        <ImageBackground
          imageStyle={{opacity: 0.9}}
          blurRadius={1}
          source={Icons.IC_BLUR}
          style={{height: '100%', width: '100%'}}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <TouchableOpacity
              onPress={() => {
                KnowMoreModalHandler();
              }}>
              <Image
                style={style.halfmodalCloseIcon}
                resizeMode="contain"
                source={Icons.IC_CLOSEBLACK}
              />
            </TouchableOpacity>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                height: '100%',
                width: '100%',
                marginHorizontal: '0%',
              }}>
              <Image
                resizeMode="contain"
                style={{height: '120%', width: '108%'}}
                source={Icons.IC_HOWITWORKS}
              />
            </View>
          </SafeAreaView>
        </ImageBackground>
      </Modal>
    );
  };
  const onBackToPremiumHandler = () => {
    setshowPaymentsList(false);
  };
  const navigateToNext = async () => {
    // Early return if no enquiryId
    if (!enquiryId) return;

    const isEmi = !!v2Quotes?.isEmiAvailable; // Simplified boolean check
    const paymentGatewayId =
      availablePaymentGateways.length > 1
        ? availablePaymentGateways.find(
            avPG => Object.keys(selectedPG)[0] === avPG.paymentGatewayName,
          )?.paymentGatewayId
        : availablePaymentGateways[0]?.paymentGatewayId;

    const payload = {
      enquiryId: `${enquiryId}`,
      sourceId: `${Configs.sourceId}`,
      isEmi: isEmi.toString(),
      emiBankId: '',
      countryProductId,
      gateway: paymentGatewayId?.toString(),
      deviceType: Platform.OS === 'ios' ? '4' : '3',
    };

    const resetCookies = async () => {
      await CookieManager.flush();
      await CookieManager.clearAll();
    };

    try {
      setIsPaymentRequestLoader(true);
      await resetCookies(); // clear cookies first

      const response = await createPaymentRequest(payload, rediectUrl);

      setIsPaymentRequestLoader(false);

      if (response?.next?.type === 'REDIRECT') {
        const {
          next: {
            subType,
            config: {url},
          },
        } = response;

        if (subType === 'NEW_PAGE') {
          setStartTimer(true);
          Linking.openURL(url);
        } else {
          AppNav.navigateToWebview(navigation, {
            url,
            countryProductId,
            enquiryId,
            parentKey:
              parentEnquiries?.cache.enquiryId ||
              navigation?.getParam('parentKey'),
            isHtml: false,
            isPaymentPageVisible: true,
            from: 'payment_trigger',
          });
        }
      } else if (response?.next?.type === 'POPUP') {
        let newFallback = {
          config: {
            ...response.next?.config,
            message: response.next?.config?.message,
            title: Strings.ALERT,
          },
        };
        setIsFallbackVisible(!!newFallback?.config?.message);
        setFallbackObject(newFallback);
      } else if (ValidationUtils.hasHTMLContent(response)) {
        AppNav.navigateToWebview(navigation, {
          url: response,
          countryProductId,
          enquiryId,
          parentKey:
            parentEnquiries?.cache.enquiryId ||
            navigation?.getParam('parentKey'),
          isHtml: true,
          isPaymentPageVisible: true,
          from: 'payment_trigger',
        });
      }
    } catch (error) {
      setIsPaymentRequestLoader(false);
      console.error('Error during payment request:', error); // Improved error logging
    }
  };

  const flightNumberChangeHandler = text => {
    setFlightNumber(text);
  };

  const emptyFallback = () => {
    setFallbackObject(null);
  };

  const RenderRecommendedAddOnHeader = ({countryProductId}) => {
    return (
      <View style={style.RecommendedAddOnsHeader}>
        <Text style={style.RecommendedAddOnsText1}>
          {countryProductId === 5
            ? 'Recommended Rider(s)'
            : 'Recommended Add-Ons'}
        </Text>
        <Text style={style.RecommendedAddOnsText2}>{Strings.YOU_SHOULD} </Text>
      </View>
    );
  };

  const handleSelectOption = (option, from) => {};

  const uploadDocumentsHandler = async (
    from = 'quotation',
    documentId = null,
  ) => {
    setIsUploadDocumentError(false);
    setIsUploadDocumentErrorMsg('');

    try {
      const image = await ImageCropPicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
        includeBase64: true,
      });
      if (!image) {
        return; // No image selected
      }

      let imageData = image;
      let images = [];
      const allowedExtensions = /(\.jpg|\.jpeg|\.png)$/i;
      const {size, filename, path, mime, sourceURL} = imageData;
      //find size 5mb
      let fileSize = size / 1024 / 1024;
      const isAllowedExtensions = allowedExtensions.exec(filename || path);

      const is5MbFileSize = fileSize <= 5;
      if (!isAllowedExtensions) {
        throw new Error('Only JPG, JPEG, and PNG files are allowed.');
      }
      if (!is5MbFileSize) {
        throw new Error('File size should be less than 5MB.');
      }
      const pathArray = path.split('/');
      const originalName =
        filename || (path && pathArray.length > 0)
          ? pathArray[pathArray.length - 1]
          : `Document_${new Date().getTime()}.jpg`;
      const uri =
        Platform.OS === 'ios' && sourceURL
          ? sourceURL.replace('file://', '')
          : path;

      images.push({
        filename: originalName,
        name: originalName,
        filetype: mime,
        uri: uri,
        type: mime,
        id: parseInt(0, 10),
        size: size,
        path: path,
      });
      images &&
        images.length > 0 &&
        images.map(async image => {
          let formData = new FormData();
          formData.append('file', image);
          formData.append('enquiryId', enquiryId);
          formData.append('documentId', documentId ? documentId : '53');

          // This API will break for sometimes in third Party debugger API . Suggest to use defalut debbuger While hitting this API
          setIsLoader(true);
          const res = await uploadDocuments(formData, rediectUrl, enquiryId);
          setIsLoader(false);
          setIsUploadDocumentError(false);
          setIsUploadDocumentErrorMsg('');
          if (res.docId) {
            const handlerDocId = from !== 'quotation' ? res.docId : null;
            const otherDocId = from === 'quotation' ? res.docId : null;
            let actionType = 'upload';
            enquiryHandler(
              otherDocId,
              handlerDocId,
              null,
              image,
              from,
              actionType,
            );
          }
        });
    } catch (error) {
      setIsLoader(false);
      if (
        error.message !== 'User cancelled image selection' &&
        error.code !== '-128'
      ) {
        console.log('Error selecting image:', error);
        setIsUploadDocumentError(true);
        setIsUploadDocumentErrorMsg(
          'An error occurred while selecting/uploading the image.' +
            ` ${error.message}`,
        );
      }
    }
  };
  const uploadMultiDocumentsHandler = async (
    from,
    documentId = null,
    validations,
    docSelectionType = 'file',
  ) => {
    try {
      const imageOptions = {
        width: 300,
        height: 400,
        cropping: true,
        includeBase64: true,
        multiple: true,
        mediaType: 'photo',
      };
      // {
      //   size: '10485760',
      //   allowedExtensions: ['png', 'jpg', 'jpeg', 'pdf'],
      //   docLimit: '2',
      // }
      const userDocSelectionType = {
        file: Symbol('file'),
        image: Symbol('image'),
      };

      const [imageFiles, pdfFiles] = await Promise.all([
        userDocSelectionType[docSelectionType] == userDocSelectionType.image &&
          ImageCropPicker.openPicker(imageOptions).catch(() => []),
        userDocSelectionType[docSelectionType] == userDocSelectionType.file &&
          pick({
            allowMultiSelection: true,
            type: ['image/*', 'application/pdf'],
          }).catch(() => []),
      ]);
      const allowedExtensions = /(\.jpg|\.jpeg|\.png)$/i;
      const allowedPdfExtensions = /(\.pdf)$/i;

      let uploadedDocuments = {...multipleDocumentUploaderRes, enquiryId};

      const promises = [];
      setMultipleDocumentIsErrorState({
        ...multipleDocumentIstErrorState,
        [from]: {status: false, msg: ''},
      });

      // Handle image files
      setIsLoader(true);

      if (
        (uploadedDocuments?.[from]?.length || 0) +
          (imageFiles?.length || 0) +
          (pdfFiles?.length || 0) >
        validations?.[0].docLimit
      ) {
        throw new Error('You are only allowed to upload a maximum of 2 files.');
      }

      if (
        imageFiles &&
        imageFiles.length > 0 &&
        imageFiles.length <= validations?.[0].docLimit
      ) {
        promises.push(
          ...imageFiles.map(async file => {
            const {size, filename, path, mime, sourceURL} = file;

            const isAllowedExtensions = allowedExtensions.exec(
              filename || path,
            );
            const is5MbFileSize =
              size / (1024 * 1024) <= +(validations[0].size / 2);
            if (!isAllowedExtensions) {
              throw new Error('Only JPG, JPEG, and PNG files are allowed.');
            }
            if (!is5MbFileSize) {
              throw new Error('File size should be less than 5MB.');
            }
            const pathArray = path.split('/');
            const originalName =
              filename || (path && pathArray.length > 0)
                ? pathArray[pathArray.length - 1]
                : `Document_${new Date().getTime()}.jpg`;
            const uri =
              Platform.OS === 'ios' && sourceURL
                ? sourceURL.replace('file://', '')
                : path;

            let formData = new FormData();
            formData.append('file', {
              name: originalName,
              type: mime,
              uri: Platform.OS === 'android' ? `file://${uri}` : uri,
            });
            formData.append('enquiryId', enquiryId);
            formData.append('documentId', documentId || '53');
            const res = await uploadDocuments(formData, rediectUrl, enquiryId);

            if (res.docId) {
              if (from) {
                uploadedDocuments[from] = uploadedDocuments[from] || [];
                uploadedDocuments[from].push({
                  url: res.docId,
                  fileName: originalName,
                  updatedBy: parentEnquiries?.name,
                });
              }
            }

            // Return a resolved promise when there's nothing to process for this file
            return Promise.resolve();
          }),
        );
      }

      // Handle PDF files
      if (
        pdfFiles &&
        pdfFiles.length > 0 &&
        pdfFiles.length < validations?.[0].docLimit
      ) {
        promises.push(
          ...pdfFiles.map(async file => {
            const {size, name, uri} = file;

            const isPdf = allowedPdfExtensions.exec(name);
            const is5MbFileSize =
              size / (1024 * 1024) <= +(validations[0].size / 2);
            if (!isPdf) {
              throw new Error('Only Pdf files are allowed.');
            }
            if (!is5MbFileSize) {
              throw new Error('File size should be less than 5MB.');
            }
            const originalName = name || `Document_${new Date().getTime()}.pdf`;
            const pdfUri = Platform.OS === 'android' ? `file://${uri}` : uri;

            let formData = new FormData();
            formData.append('file', {
              name: originalName,
              type: 'application/pdf',
              uri: pdfUri,
            });
            formData.append('enquiryId', enquiryId);
            formData.append('documentId', documentId || '53');

            const res = await uploadDocuments(formData, rediectUrl, enquiryId);

            if (res.docId) {
              if (from) {
                uploadedDocuments[from] = uploadedDocuments[from] || [];
                uploadedDocuments[from].push({
                  url: res.docId,
                  fileName: originalName,
                  updatedBy: parentEnquiries?.name,
                });
              }
            }

            // Return a resolved promise when there's nothing to process for this file
            return Promise.resolve();
          }),
        );
      }

      // Wait for all the promises to resolve
      await Promise.all(promises);
      setIsLoader(false);

      console.log(uploadedDocuments, 'uploadedDocuments2');
      // You can call setMultipleDocumentUploaderRes(uploadedDocuments) here if needed
      setIsUpdatedDocuments(
        _.isEqual(multipleDocumentUploaderRes, uploadedDocuments, true) ==
          false,
      );
      setMultipleDocumentUploaderRes(uploadedDocuments);
    } catch (error) {
      setIsLoader(false);
      if (
        error.message !== 'User cancelled image selection' &&
        error.code !== '-128'
      ) {
        console.log('Error selecting image:', error);

        setIsLoader(false);
        setMultipleDocumentIsErrorState({
          ...multipleDocumentIstErrorState,
          [from]: {
            status: true,
            msg: error.message,
          },
        });
      }
    }
  };

  const enquiryHandler = (
    url,
    url2,
    signedUrl,
    image,
    from = null,
    actionType = null,
  ) => {
    let refererurl = rediectUrl;
    let nextJsonUrl = {
      method: 'PUT',
      url: `${Configs.BASE_URL}/user/enquiry`,
    };
    let nextJsonUrlBody = null;
    if (image && image.name && url2) {
      // Filled form

      if (!v2Quotes?.isMAFEnabled || from == 'form') {
        nextJsonUrlBody = {
          medicalApplicationUrls: [
            {
              fileName: image.filename,
              url: url2,
              updatedBy: `By User ${parentEnquiries?.name}`,
            },
          ],
          filledMafInsurerIdDD: {
            value: v2Quotes?.providerId,
            dataType: 2,
          },
          enquiryId: enquiryId,
        };
      } else {
        nextJsonUrlBody = {
          [`${v2Quotes?.providerId}signedMedicalApplicationUrls`]: [
            {
              url: url,
              updatedBy: `By User ${parentEnquiries?.name}`,
            },
          ],
          enquiryId: enquiryId,
          clippedDigitalSignatureUrls: [
            {
              fileName: image.filename,
              url: url2,
              signedUrl: signedUrl,
            },
          ],
        };
      }
    } else if (image && image.name) {
      // QOUTATION
      if (!!v2Quotes?.isMAFEnabled || from == 'quotation') {
        nextJsonUrlBody = {
          [`${v2Quotes?.providerId}manuallySignedQuotationUrls`]: [
            {
              fileName: image.filename,
              url: url,
              updatedBy: `By User ${parentEnquiries?.name}`,
            },
          ],
          enquiryId: enquiryId,
        };
      } else {
        nextJsonUrlBody = {
          [`${v2Quotes?.providerId}manuallySignedQuotationUrls`]: [
            {
              fileName: image.filename,
              url: url,
              updatedBy: `By User ${parentEnquiries?.name}`,
            },
          ],
          enquiryId: enquiryId,
        };
      }
    }

    if (nextJsonUrlBody) {
      checkoutEnquiry(
        nextJsonUrl.method,
        nextJsonUrl.url,
        nextJsonUrlBody,
        refererurl,
        countryProductId,
      )
        .then(res => {
          if (from == 'quotation') {
            if (actionType == 'uplaod') {
              setEnquiries({...enquiries, ...nextJsonUrlBody});
            } else if (actionType == 'delete') {
            }
            setisAlreadQuotationAvailabale({url});
          } else if (from == 'form') {
            setisAlreadyMafAvailabale({url: url2});
          }
          return res;
        })
        .catch(err => {
          console.log(err);
          return err;
        });
    }
  };
  const getSignedUrlHandler = () => {
    let body = null;
    if (parentEnquiries?.digitalSignatureUrls?.[0]?.url) {
      body = {
        url: parentEnquiries?.digitalSignatureUrls?.[0]?.url,
        enquiryId: enquiryId,
      };
    }
    body &&
      getsignedurl(body, rediectUrl)
        .then(res => {
          const handleDownload = async imageUrl => {
            try {
              let downloadPath = `${RNFS.CachesDirectoryPath}/image.jpg`;
              if (Platform.OS == 'ios') {
                downloadPath = `${RNFS.CachesDirectoryPath}/image.jpg`;
                setPreviousDigitalSignImage(downloadPath);
              } else {
                downloadPath = `${RNFS.ExternalDirectoryPath}/image.jpg`;
                setPreviousDigitalSignImage('file://' + downloadPath);
              }
              // const downloadPath = `${RNFS.CachesDirectoryPath}/image.jpg`;
              const response = await RNFS.downloadFile({
                fromUrl: res.ttlDocUrl,
                toFile: downloadPath,
              }).promise;
              console.log(response, 'response111', downloadPath);
              // Check if the download was successful
              if (response.statusCode === 201 || response.statusCode === 200) {
                // Update the state or store the downloadPath to display it within the app
                // For example, you can store it in the component's state:
                if (Platform.OS == 'ios') {
                  setPreviousDigitalSignImage(downloadPath);
                } else {
                  setPreviousDigitalSignImage('file://' + downloadPath);
                }
              } else {
                console.log('Error downloading image:', response);
              }
            } catch (error) {
              console.log('Error downloading image:', error);
            }
          };

          handleDownload();
          return res;
        })
        .catch(err => {
          console.log(err, 'err');
        });
  };
  const onViewQuotationHandler = () => {
    getViewQuotePdfLink(enquiryId, parentEnquiries?.planId, rediectUrl)
      .then(res => {
        if (res.success) {
          if (res.quotationPdf.signedUrl !== '') {
            Linking.openURL(res.quotationPdf.signedUrl);
          }
        }
      })
      .catch(err => {
        return console.log(err, 'Error Massege');
      });
  };
  const onViewFilledFormHandler = () => {
    getFilledFormPdfLink(
      enquiryId,
      parentEnquiries?.planId,
      rediectUrl,
      countryProductId,
    )
      .then(res => {
        if (!res.isError) {
          if (res.signedUrl !== '') {
            Linking.openURL(res.signedUrl);
          }
        }
      })
      .catch(err => {
        return console.log(err, 'Error Massege');
      });
  };
  const onDownloadSignedHandler = (from = null) => {
    setIsLoader(true);
    let body = null;
    if (enquiries && from == 'form') {
      body = {
        url:
          parentEnquiries?.['medicalApplicationUrls']?.[0]?.url ||
          parentEnquiries?.[
            `${v2Quotes?.providerId}signedMedicalApplicationUrls`
          ]?.[0]?.url ||
          parentEnquiries?.[
            `${v2Quotes?.planId}signedMedicalApplicationUrls`
          ]?.[0]?.url ||
          parentEnquiries?.[`${v2Quotes?.planId}medicalApplicationUrls`]?.[0]
            ?.url,
        pbMatrixLeadId: parentEnquiries?.pbMatrixLeadId,
      };
    } else if (enquiries && from == 'quotation') {
      body = {
        url:
          parentEnquiries?.[
            `${v2Quotes?.providerId}digitalSignedQuotationUrls`
          ]?.[0]?.url ||
          parentEnquiries?.[
            `${v2Quotes?.providerId}manuallySignedQuotationUrls`
          ]?.[0].url,
        pbMatrixLeadId: parentEnquiries?.pbMatrixLeadId,
      };
    }
    body &&
      getsignedurl(body, rediectUrl)
        .then(res => {
          setIsLoader(false);
          Linking.openURL(res.ttlDocUrl);
          return res;
        })
        .catch(err => {
          setIsLoader(false);
          return err;
        });
  };
  const onViewDocumentsHandler = (url = '') => {
    let body = null;
    if (enquiries && url) {
      body = {
        url: url,
        enquiryId: enquiryId,
      };
    }
    body &&
      getsignedurl(body, rediectUrl)
        .then(res => {
          Linking.openURL(res.ttlDocUrl);
          return res;
        })
        .catch(err => err);
  };
  const onRemoveDocumentsHandler = (from = '', url = '') => {
    if (from && url) {
      let temp = {...multipleDocumentUploaderRes};
      temp[from] = temp?.[from].filter(item => item.url != url);
      let body = null;
      if (_.isEqual(multipleDocumentUploaderRes, temp, true) == false) {
        body = {
          enquiryId: enquiryId,
          docUrls: [url],
        };
      }
      setIsUpdatedDocuments(
        _.isEqual(multipleDocumentUploaderRes, temp, true) == false,
      );
      setMultipleDocumentUploaderRes(temp);

      body &&
        parentEnquiries?.[from]?.find(item => item.url == url) &&
        deleteMaf(body, rediectUrl)
          .then(res => {
            console.log(res);
            return res;
          })
          .catch(err => {
            return err;
          });
    }
  };
  const enquiryDocumentHandler = () => {
    let refererurl = rediectUrl;
    let nextJsonUrl = {
      method: 'PUT',
      url: `${Configs.BASE_URL}/user/enquiry`,
    };
    let nextJsonUrlBody = null;
    if (multipleDocumentUploaderRes && isUpdatedDocuments) {
      nextJsonUrlBody = multipleDocumentUploaderRes;
    }

    if (nextJsonUrlBody) {
      checkoutEnquiry(
        nextJsonUrl.method,
        nextJsonUrl.url,
        nextJsonUrlBody,
        refererurl,
        countryProductId,
      )
        .then(res => {
          console.log(res);
          setIsUpdatedDocuments(false);
          return res;
        })
        .catch(err => {
          console.log(err);
          return err;
        });
    }
  };
  const onDeleteSignedHandler = (from = null) => {
    setIsLoader(true);
    let body = null;
    if (
      enquiryId &&
      enquiries &&
      from == 'form'
      // &&
      // parentEnquiries?.['23signedMedicalApplicationUrls']
    ) {
      if (
        typeof isAlreadyMafAvailabale == 'object' &&
        'url' in isAlreadyMafAvailabale
      ) {
        body = {
          enquiryId: enquiryId,
          docUrls: [isAlreadyMafAvailabale?.url],
        };
      } else {
        const enq = enquiries?.enquiries?.[0];
        console.log('isAlreadyMafAvailabale 2', isAlreadyMafAvailabale, enq);

        body = {
          enquiryId: enquiryId,
          docUrls: [
            enq?.['medicalApplicationUrls']?.[0]?.url ||
              enq?.[`${v2Quotes?.providerId}signedMedicalApplicationUrls`]?.[0]
                ?.url,
          ],
        };
      }
    } else if (
      enquiryId &&
      enquiries &&
      from == 'quotation'
      // &&
      // enquiries?.[0]?.['23digitalSignedQuotationUrls']
    ) {
      if (
        typeof isAlreadQuotationAvailabale == 'object' &&
        'url' in isAlreadQuotationAvailabale
      ) {
        body = {
          enquiryId: enquiryId,
          docUrls: [isAlreadQuotationAvailabale?.url],
        };
      } else {
        body = {
          enquiryId: enquiryId,
          docUrls: [
            parentEnquiries?.[
              `${v2Quotes?.providerId}digitalSignedQuotationUrls`
            ]?.[0]?.url ||
              parentEnquiries?.[
                `${v2Quotes?.providerId}manuallySignedQuotationUrls`
              ]?.[0]?.url,
          ],
        };
      }
    }
    body &&
      deleteMaf(body, rediectUrl)
        .then(res => {
          setIsLoader(false);
          from == 'form'
            ? setisAlreadyMafAvailabale(false)
            : setisAlreadQuotationAvailabale(false);
          return res;
        })
        .catch(err => {
          setIsLoader(false);

          return err;
        });
  };
  const healthCheckboxHandler = (value = null) => {
    setIsNoClaim(value);
  };
  const health2ndCheckboxHandler = (value = null) => {
    setIsNoClaim2(value);
  };
  const onBackPressHandler = async () => {
    if (checkoutFromPage == 'Recent_Search') {
      StorageUtils.removeDataFromStorage(StorageKeys.UTM_PARAMS);
    }
    resetState();
    parentEnquiries?.back?.config?.url ? 
      (await URLUtils.validateDeepLinkingRedirection(
        navigation,
        AppNav,
        parentEnquiries?.back?.config?.url,
        false,
      )) : navigation.navigate(RouteKeys.PB_TABS);
  };
  const setCriticalDetailsHandler = () => {
    if (!('fallback' in enquiries)) {
      setValidFirstKeyData([
        {
          title: 'Full Name',
          value:
            (parentEnquiries?.firstName || '') +
            (parentEnquiries?.middleName || '') +
            (parentEnquiries?.lastName || ''),
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Gender',
          value: parentEnquiries?.gender ? parentEnquiries?.gender?.name : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Marital Status',
          value: parentEnquiries?.maritalStatus
            ? parentEnquiries?.maritalStatus.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Date Of Birth',
          value: parentEnquiries?.dateOfBirth,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Nationality',
          value: parentEnquiries?.homeCountry
            ? parentEnquiries?.homeCountry.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Occupation',
          value: parentEnquiries?.employmentType
            ? parentEnquiries?.employmentType.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Nature Of Occupation',
          value: parentEnquiries?.professionType
            ? parentEnquiries?.professionType.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Monthly Income',
          value: parentEnquiries?.income
            ? parentEnquiries?.income
                .toString()
                .replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1,')
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Smoker',
          value: parentEnquiries?.smoker ? parentEnquiries?.smoker.name : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Email',
          value: parentEnquiries?.email,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Mobile Number',
          value: parentEnquiries?.mobileNumber,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Zone',
          value:
            parentEnquiries?.countryProductId === 13 && parentEnquiries?.zone
              ? parentEnquiries?.zone.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Engine Capacity',
          value: parentEnquiries?.engineCapacity
            ? parentEnquiries?.engineCapacity.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'UAE Driving Experience',
          value: parentEnquiries?.uaeDrivingExperience
            ? parentEnquiries?.uaeDrivingExperience.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Car Make',
          value: parentEnquiries?.makeId ? parentEnquiries?.makeId.name : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Car Model',
          value: parentEnquiries?.modelId
            ? parentEnquiries?.modelId.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Car Variant',
          value: parentEnquiries?.variantId
            ? parentEnquiries?.variantId.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Car Type',
          value:
            !_.isNil(parentEnquiries?.carTypeId) &&
            parentEnquiries?.countryProductId === 1
              ? parentEnquiries?.carTypeId.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Seating Capacity',
          value:
            !_.isNil(parentEnquiries?.seatingCapacity) &&
            parentEnquiries?.countryProductId === 1
              ? parentEnquiries?.seatingCapacity.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'No. of Cylinders',
          value:
            !_.isNil(parentEnquiries?.cylinderNumber) &&
            parentEnquiries?.countryProductId === 1
              ? parentEnquiries?.cylinderNumber.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Previous Insurer',
          value:
            !_.isNil(parentEnquiries?.previousInsurer) &&
            parentEnquiries?.countryProductId === 1
              ? parentEnquiries?.previousInsurer.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Model Year',
          value: !_.isNil(parentEnquiries?.modelYear)
            ? parentEnquiries?.modelYear.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Car Registration Year',
          value: !_.isNil(parentEnquiries?.registrationYear)
            ? parentEnquiries?.registrationYear.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Is your Car Brand New? ',
          value: !_.isNil(parentEnquiries?.isBrandNew)
            ? parentEnquiries?.isBrandNew.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Are you buying a Second Hand Car ?',
          value: !_.isNil(parentEnquiries?.isSecondHand)
            ? parentEnquiries?.isSecondHand.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Is Claim Made',
          value: !_.isNil(parentEnquiries?.isClaimMade)
            ? parentEnquiries?.isClaimMade.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Proof Type',
          value:
            !_.isNil(parentEnquiries?.proofType) &&
            !_.isNil(parentEnquiries?.isClaimMade) &&
            !parentEnquiries?.isClaimMade.id
              ? parentEnquiries?.proofType.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Number of Years without any Claim',
          value:
            !_.isNil(parentEnquiries?.noOfProofs) &&
            parentEnquiries?.proofType &&
            parentEnquiries?.proofType.id != 0 &&
            !parentEnquiries?.isClaimMade.id
              ? parentEnquiries?.noOfProofs.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: "What is Your Vehicle's Specification ?",
          value: !_.isNil(parentEnquiries?.isModified)
            ? parentEnquiries?.isModified.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'When do you want to register your car ?',
          value:
            !_.isNil(parentEnquiries?.newPolicyStartDate) &&
            parentEnquiries?.countryProductId === 1
              ? parentEnquiries?.newPolicyStartDate
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Has your Previous Policy Expired ?',
          value: !_.isNil(parentEnquiries?.isPreviousPolicyExpired)
            ? parentEnquiries?.isPreviousPolicyExpired.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Previous Policy Type',
          value: !_.isNil(parentEnquiries?.previousPolicyType)
            ? parentEnquiries?.previousPolicyType.name
            : null,
          tooltip: null,
          subValue: null,
        },
        {
          title: 'Are you a Covid Warrior ?',
          value:
            !_.isNil(parentEnquiries?.isCovidSavior) &&
            parentEnquiries?.countryProductId === 1
              ? parentEnquiries?.isCovidSavior.name
              : null,
          tooltip: null,
          subValue: null,
        },
        {
          title:
            "Is your Vehicle registered under a Company's name for personal use ?",
          value:
            !_.isNil(parentEnquiries?.isCompanyOwnedVehicle) &&
            parentEnquiries?.countryProductId === 1
              ? parentEnquiries?.isCompanyOwnedVehicle.name
              : null,
          tooltip: null,
          subValue: null,
        },
      ]);
    }
  };
  const RenderModal = ({...props}) => {
    return (
      <UploadDocuments
        isModalVisible={multipleDocumentUploaderisModalVisible}
        errorState={multipleDocumentIstErrorState}
        isLoader={isLoader}
        modalvisibleHandler={modalvisibleHandler}
        enquiryDocumentHandler={enquiryDocumentHandler}
        onRemoveDocumentsHandler={onRemoveDocumentsHandler}
        onViewDocumentsHandler={onViewDocumentsHandler}
        multipleDocumentUploaderRes={multipleDocumentUploaderRes}
        uploadDocumentsHandler={uploadMultiDocumentsHandler}
      />
    );
  };
  const calculateFinalPayableAmount = () => {
    const finalPayableAmount =
      (+v2Quotes?.payableAmount?.id || 0) +
      +(selectedOption
        ? 'isActive' in selectedOption
          ? selectedOption.isActive && (+selectedOption?.payableAmount?.id || 0)
          : +selectedOption?.payableAmount?.id || 0
        : 0) +
      (referralPlans
        ? Object.values(referralPlans).reduce(
            (acc, currentValue, index, arr) => {
              acc = acc + currentValue.payableAmount?.id;
              return acc;
            },
            0,
          )
        : 0);
    return finalPayableAmount.toFixed('2');
  };
  const HidePromo = v2Quotes?.enableCoupon;
  const isPospCars24Lead =
    countryProductId &&
    countryProductId == 1 &&
    enquiries &&
    parentEnquiries?.utmSource &&
    UtmParamsUtils.checkPospCars24Lead(parentEnquiries?.utmSource)
      ? true
      : false;

  const isPromotionalCodeEnable =
    ((countryProductId == 1 && !isPospCars24Lead) ||
      countryProductId == 2 ||
      (countryProductId == 5 && HidePromo)) &&
    !orderId;
  const finalPayableAmount = calculateFinalPayableAmount();
  let isPaymentButtonVisible = null;
  switch (countryProductId) {
    case 3:
      isPaymentButtonVisible =
        !!+finalPayableAmount &&
        v2Quotes?.isPaymentEnabled &&
        availablePaymentGateways.length > 0;

      break;
    case 5:
      isPaymentButtonVisible =
        !!+finalPayableAmount &&
        !v2Quotes?.referral?.isReferral &&
        availablePaymentGateways.length > 0;

      break;

    default:
      isPaymentButtonVisible =
        !!+finalPayableAmount && availablePaymentGateways.length > 0;
      break;
  }
  const shouldShowFallbackPopup = ({enquiries, v2Quotes, hardCodedMessage}) => {
    
    let newFallback = null;

    if (enquiries && enquiries.fallback) {
      newFallback = enquiries.fallback;
    } else if (v2Quotes && v2Quotes.fallback) {
      newFallback = {
        ...v2Quotes.fallback,
        config: {
          ...v2Quotes.fallback?.config,
          message: v2Quotes.fallback?.config?.message || hardCodedMessage,
        },
      };
    } else if (v2Quotes && v2Quotes?.next?.type === 'POPUP') {
      newFallback = {
        ...v2Quotes.next,
        config: {
          ...v2Quotes?.next?.config,
          message: v2Quotes?.next?.config?.message || hardCodedMessage,
        },
      };
    }
    setIsFallbackVisible(!!(newFallback && newFallback.config?.message));
    setFallbackObject(newFallback);
    return !!(newFallback && newFallback.config?.message);
  };
  console.log(isFallbackVisible, 'isFallbackVisible', fallbackObject);

  const closeFallbackPopup = () => {
    setIsFallbackVisible(false);
    setFallbackObject(null);
  };

  if (fallbackObject) {
    if (!fallbackObject?.config?.message) {
      URLUtils.validateFallbackRedirection(navigation, fallbackObject);
      return null;
    } else
      return (
        <FallbackPopup
          isFallbackVisible={isFallbackVisible}
          setIsFallbackVisible={closeFallbackPopup}
          fallbackConfig={fallbackObject}
          emptyFallback={emptyFallback}
        />
      );
  }

  // Define a variable for your condition
  let isMAFConditionFulfilled = true;
  if (
    isMAFConditionFulfilled &&
    (parentEnquiries?.['medicalApplicationUrls']?.[0]?.url ||
      parentEnquiries?.[
        `${v2Quotes?.providerId}signedMedicalApplicationUrls`
      ]?.[0]?.url ||
      parentEnquiries?.[`${v2Quotes?.planId}signedMedicalApplicationUrls`]?.[0]
        ?.url ||
      parentEnquiries?.[`${v2Quotes?.planId}medicalApplicationUrls`]?.[0]
        ?.url) &&
    isAlreadyMafAvailabale
  ) {
    isMAFConditionFulfilled = false;
  }

  const isMafShown =
    enquiries &&
    parentEnquiries &&
    (parentEnquiries?.['medicalApplicationUrls']?.[0]?.url ||
      parentEnquiries?.[
        `${v2Quotes?.providerId}signedMedicalApplicationUrls`
      ]?.[0]?.url ||
      parentEnquiries?.[`${v2Quotes?.planId}signedMedicalApplicationUrls`]?.[0]
        ?.url ||
      parentEnquiries?.[`${v2Quotes?.planId}medicalApplicationUrls`]?.[0]?.url);

  // If shouldOpenWebview is true, show loader while navigating to webview
  if (shouldOpenWebview) {
    return <Loader />;
  }

  return (
    <>
      {isLoader || isPaymentRequestLoader ? (
        <Loader />
      ) : (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors.WHITE}}>
          <View style={style.checkoutMainContainer}>
            {isKnowMoreModalVisible && renderKnowMoreModal()}
            {digitalSignCallFrom && (
              <DigitalSignature
                availableOptionsLabel={['Sign on screen', 'Camera', 'Upload']}
                isCameraEnable={true} // defalut value is true
                isUploadEnable={true} // defalut value is true
                isDigitalSignEnable={true} // defalut value is true
                previousDigitalSignImage={previousDigitalSignImage}
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}
                handleSelectOption={handleSelectOption}
                from={digitalSignCallFrom}
                v2Quotes={v2Quotes}
                enquiries={enquiries.enquiries}
              />
            )}
            {addOnIsLoading && <Loader />}
            <View style={{marginHorizontal: '2.5%', marginBottom: '2.5%'}}>
              <IntialHeader
                onBackHandler={() => {
                  onBackPressHandler();
                }}
                adjacentTitle={'Checkout'}
              />
            </View>
            <View style={{flex: 1}}>
              <ScrollView
                indicatorStyle={'black'}
                keyboardShouldPersistTaps={'handled'}
                onScroll={event => {
                  isToolTipShow && setIsToolTipShow(false);
                  Keyboard.dismiss();
                }}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                  />
                }>
                {refreshing && (
                  <CustomRefreshText
                    refreshing={refreshing}
                    refreshingText={draggingText}
                  />
                )}
                <View>
                  {showPaymentsList ? (
                    <PaymentList
                      enquiries={enquiries}
                      onBackToPremiumHandler={onBackToPremiumHandler}
                      availablePaymentGateways={availablePaymentGateways}
                      v2Quotes={v2Quotes}
                      KnowMoreModalHandler={KnowMoreModalHandler}
                      getValue={pg => {
                        setSelectedPG({...pg});
                      }}
                      finalPayableAmount={finalPayableAmount}
                    />
                  ) : (
                    <View style={{marginBottom: '5%'}}>
                      {v2Quotes && enquiries && (
                        <PremiumBreakupCard
                          v2Quotes={v2Quotes}
                          enquiries={parentEnquiries}
                          selectedOption={selectedOption}
                          onRefresh={onRefresh}
                          finalPayableAmount={finalPayableAmount}
                          referralPlans={referralPlans}
                        />
                      )}
                    </View>
                  )}
                  {countryProductId == 3 && isRequestSent?.message && (
                    <View style={{margin: '2.5%'}}>
                      <Text style={style.requestLinkMsg}>
                        {isRequestSent?.message}
                      </Text>
                    </View>
                  )}
                  {countryProductId == 2 && v2Quotes?.referalMessage && (
                    <View style={{margin: '2.5%'}}>
                      <YellowBanner
                        title={`${v2Quotes?.referalMessage}`}></YellowBanner>
                    </View>
                  )}
                  {enquiries &&
                    v2Quotes &&
                    countryProductId == 5 &&
                    !orderId && (
                      <View style={style.downloadQuoation}>
                        <TouchableOpacity
                          onPress={() => {
                            onViewQuotationHandler();
                          }}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontWeight: '500',
                              color: Colors.BLUE_D1,
                            }}>
                            {Strings.DOWNLOAD_QUOTATION}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    )}

                  {enquiries &&
                    v2Quotes &&
                    countryProductId == 3 &&
                    !orderId &&
                    ((parentEnquiries?.[
                      `${v2Quotes?.providerId}digitalSignedQuotationUrls`
                    ] &&
                      isAlreadQuotationAvailabale) ||
                    isAlreadQuotationAvailabale ? (
                      <View
                        style={{
                          marginHorizontal: '2.5%',
                          marginVertical: '5%',
                        }}>
                        <View>
                          <TouchableOpacity
                            style={style.signDigitalButtonSuccess}
                            onPress={() => {
                              onViewFilledFormHandler();
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <Image
                                style={style.signDigitalIcon}
                                resizeMode="contain"
                                source={Icons.IC_CHECK}
                              />
                              <Text
                                style={{
                                  fontSize: 14,
                                  fontWeight: '600',
                                  color: Colors.GREEN,
                                }}>
                                {Strings.SIGNED_QUOTATION_UPLOADED}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginHorizontal: '2.5%',
                          }}>
                          <TouchableOpacity
                            onPress={() => {
                              onDownloadSignedHandler('quotation');
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <Image
                                style={style.signDigitalIcon}
                                resizeMode="contain"
                                source={Icons.IC_DOWNLOAD}
                              />
                              <Text
                                style={{
                                  fontSize: 14,
                                  fontWeight: '500',
                                  color: Colors.V2_Text,
                                }}>
                                {Strings.DOWNLOAD}
                              </Text>
                            </View>
                          </TouchableOpacity>
                          {!isPlanTermHayah ? (
                            <TouchableOpacity
                              onPress={() => {
                                onDeleteSignedHandler('quotation');
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                }}>
                                <Image
                                  style={style.signDigitalIcon}
                                  resizeMode="contain"
                                  source={Icons.IC_CROSS}
                                />
                                <Text
                                  style={{
                                    fontSize: 14,
                                    fontWeight: '500',
                                    color: Colors.V2_Text,
                                  }}>
                                  {Strings.REMOVE}
                                </Text>
                              </View>
                            </TouchableOpacity>
                          ) : null}
                        </View>
                      </View>
                    ) : (
                      <>
                        <View style={style.downloadQuoation}>
                          <TouchableOpacity
                            onPress={() => {
                              onViewQuotationHandler();
                            }}>
                            <Text
                              style={{
                                fontSize: 14,
                                fontWeight: '500',
                                color: Colors.BLUE_D1,
                              }}>
                              {Strings.DOWNLOAD_QUOTATION}
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </>
                    ))}
                  {/* {countryProductId &&
                    countryProductId == 1 &&
                    v2Quotes &&
                    enquiries && (
                      <View
                        style={{
                          width: '95%',
                          justifyContent: 'center',
                          alignSelf: 'center',
                        }}>
                        {multipleDocumentUploaderisModalVisible ? (
                          <Modal
                            animationType="fade"
                            transparent={multipleDocumentUploaderisModalVisible}
                            visible={multipleDocumentUploaderisModalVisible}>
                            <RenderModal />
                          </Modal>
                        ) : (
                          <View style={{marginVertical: '2.5%'}}>
                            <RenderModal />
                          </View>
                        )}
                      </View>
                    )} */}

                  {countryProductId == 3 && v2Quotes?.isPaymentEnabled && (
                    <View style={{margin: '2.5%'}}>
                      <Text
                        style={{
                          color: Colors.V2_Text,
                          fontSize: 14,
                          fontWeight: '500',
                        }}>
                        {Strings.I_AGREE_TO}
                      </Text>
                    </View>
                  )}

                  {countryProductId == 3 ? (
                    <View
                      style={[
                        style.healthConditionContainer,
                        !v2Quotes?.isPaymentEnabled && {
                          marginHorizontal: 0,
                          paddingHorizontal: 0,
                          backgroundColor: Colors.WHITE,
                        },
                      ]}>
                      {v2Quotes?.isPaymentEnabled ? (
                        <>
                          <View style={{marginVertical: '2.5%'}}>
                            <CheckBoxCheckout
                              getValue={value => {
                                healthCheckboxHandler(value);
                              }}
                              value={isNoClaim}
                              countryProductId={countryProductId}
                              label={Strings.BY_PROCEEDING_FORWARD}
                            />
                          </View>
                          <View>
                            <CheckBoxCheckout
                              getValue={value => {
                                health2ndCheckboxHandler(value);
                              }}
                              value={isNoClaim2}
                              countryProductId={countryProductId}
                              label={Strings.I_ALSO_UNDERSTAND}
                            />
                          </View>
                        </>
                      ) : (
                        <View style={{marginRight: '2.5%'}}>
                          <YellowBanner>
                            <Text
                              style={{
                                color: Colors.YELLOW_TEXT1,
                                fontSize: 14,
                                fontWeight: '600',
                                margin: '5%',
                              }}>
                              {Strings.SOME_ADDITIONAL_DETAILS}
                            </Text>
                          </YellowBanner>
                        </View>
                      )}
                    </View>
                  ) : (
                    <View
                      style={[
                        style.termAndConditionContainer,
                        {marginVertical: '2.5%'},
                      ]}>
                      {countryProductId == 1 && (
                        <View
                          style={{
                            flexDirection: 'row',
                            marginVertical: '2.5%',
                          }}>
                          <Text
                            style={{
                              fontSize: 14,
                              color: Colors.V2_Text,
                              width: '100%',
                              fontWeight: '500',
                            }}>
                            {Strings.BY_CLICKING_ON}
                            <Text
                              onPress={() => {
                                Linking.openURL(
                                  'https://www.policybazaar.ae/legal-and-admin-policies/',
                                );
                              }}
                              style={{color: Colors.BLUE_D1}}>
                              {' '}
                              {Strings.TNC}{' '}
                            </Text>
                            {Strings.AND_CONFIRM_THAT}
                          </Text>
                        </View>
                      )}

                      {countryProductId == 1 &&
                        parentEnquiries?.isClaimMade?.id != 1 && (
                          <CheckBoxCheckout
                            getValue={value => {
                              setIsNoClaim(value);
                            }}
                            value={isNoClaim}
                            countryProductId={countryProductId}
                            label={`I agree to provide ${
                              parentEnquiries?.proofType?.id == 2
                                ? 'No Claim Self Declaration'
                                : 'No Claim Certificate (from Insurer)'
                            } for the last ${
                              parentEnquiries?.noOfProofs?.id
                            } year${
                              parentEnquiries?.noOfProofs?.id > 1 ? 's' : ''
                            }.`}
                          />
                        )}
                      {countryProductId == 2 && (
                        <CheckBoxCheckout
                          getValue={value => {
                            setIsNoClaim(value);
                          }}
                          value={isNoClaim}
                          countryProductId={countryProductId}>
                          <Text
                            style={{
                              fontSize: 14,
                              color: Colors.V2_Text,
                              width: '90%',
                              fontWeight: '600',
                            }}>
                            {Strings.BY_CHECKING_THIS}
                            <Text
                              onPress={() => {
                                Linking.openURL(v2Quotes?.tncDocUrl);
                              }}
                              style={{color: Colors.BLUE10}}>
                              {' '}
                              {Strings.TERMS__CONDITIONS}
                            </Text>
                            {Strings.OF_THE}
                          </Text>
                        </CheckBoxCheckout>
                      )}
                    </View>
                  )}
                  {countryProductId == 6 ? (
                    <View style={style.insurerCardContainer4}>
                      <View
                        style={[
                          style.providerLogoContainer,
                          {width: '45%', alignItems: 'center'},
                        ]}>
                        <View style={{backgroundColor: 'white'}}>
                          <Image
                            style={style.providerLogo}
                            source={{
                              uri: `${v2Quotes?.providerLogo}`,
                            }}
                          />
                        </View>
                        <View>
                          <Text
                            style={[
                              style.insurerNameText,
                              {textAlign: 'center'},
                            ]}>
                            {v2Quotes?.planName}
                          </Text>
                        </View>
                      </View>

                      <View
                        style={[style.insurerTextContainer, {width: '45%'}]}>
                        {v2Quotes?.subLimits?.map((item, i) => {
                          if (item.value !== 'N/A') {
                            return (
                              <View
                                key={`${item.name} ${item.value}` + i}
                                style={{width: '45%'}}>
                                <Text style={style.text1}>{item?.name}</Text>
                                <Text
                                  style={[
                                    style.text2,
                                    {marginVertical: '2.5%'},
                                  ]}>
                                  {item?.value}
                                </Text>
                              </View>
                            );
                          }
                        })}
                      </View>
                      <View style={style.valueamountContainer}>
                        {v2Quotes?.limits?.map((item, i) => {
                          return (
                            <View
                              style={{width: '45%'}}
                              key={`${item.name} ${item.value}` + i}>
                              <Text style={style.text1}>{item.name}</Text>
                              <Text
                                style={[style.text2, {marginVertical: '2.5%'}]}>
                                {item.value}
                              </Text>
                            </View>
                          );
                        })}
                      </View>
                      {v2Quotes?.addons &&
                        v2Quotes?.addons?.filter(addOn => addOn.is_included)
                          .length > 0 && (
                          <View style={style.addonsContainer1}>
                            <View
                              style={{
                                width: '93%',
                                marginHorizontal: '3.5%',
                                marginVertical: '2.5%',
                              }}>
                              <TouchableOpacity
                                style={style.addonsContainer2}
                                onPress={() => setIsShowAddon(!isShowAddon)}>
                                <Text style={style.addonsText}>
                                  {Strings.ADDONS_INCLUDED}(
                                  {
                                    v2Quotes?.addons?.filter(
                                      addon =>
                                        addon.is_available &&
                                        (addon.is_included ||
                                          addon.is_selected),
                                    ).length
                                  }
                                  )
                                </Text>
                                <Image
                                  style={[
                                    style.chevronImage,
                                    {tintColor: Colors.BLUE_D1},
                                  ]}
                                  resizeMode="contain"
                                  source={{
                                    uri: !isShowAddon
                                      ? 'https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png'
                                      : 'https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png',
                                  }}
                                />
                              </TouchableOpacity>
                            </View>

                            {isShowAddon && (
                              <>
                                {v2Quotes?.addons?.map((item, i) => {
                                  return (
                                    <View
                                      key={
                                        `${item.name} ${item.coverText}` + i
                                      }>
                                      <View style={style.addonsListContainer}>
                                        <Text style={style.addonsListText}>
                                          {item.name}:{item.coverText}
                                        </Text>
                                        <Text style={style.addonPremiumText}>
                                          {item.premium > 0
                                            ? ' AED ' + item.premium
                                            : 'Free'}
                                        </Text>
                                      </View>
                                    </View>
                                  );
                                })}

                                <View style={style.totaladdonsPremium1}>
                                  <View style={style.greyline}></View>
                                  <View style={style.totaladdonsPremium2}>
                                    <Text style={style.totaladdonsPremiumText1}>
                                      {Strings.TOTAL_ADD_ONS}
                                    </Text>
                                    <Text style={style.totaladdonsPremiumText1}>
                                      {Strings.AED}{' '}
                                      {v2Quotes?.addonPremium.value}
                                    </Text>
                                  </View>
                                </View>
                              </>
                            )}
                          </View>
                        )}
                    </View>
                  ) : (
                    <View style={style.insurerCardContainer3}>
                      <View style={style.subContainer1}>
                        <View style={style.providerLogoContainer}>
                          <Image
                            style={style.providerLogo}
                            source={{
                              uri: `${v2Quotes?.providerLogo}`,
                            }}
                          />
                        </View>
                        <View style={[style.insurerTextContainer]}>
                          <View>
                            <Text style={style.insurerNameText}>
                              {v2Quotes?.planName}
                            </Text>
                          </View>
                          <View>
                            <TouchableOpacity
                              style={style.viewpolicywordingContainer}
                              onPress={policywordingHandle}>
                              <Text style={style.viewpolicywordingtext}>
                                {Strings.VIEW_POLICY_WORDING}
                              </Text>
                              <Image
                                style={[
                                  style.chevronImg,
                                  {tintColor: Colors.BLUE_D1},
                                ]}
                                resizeMode="contain"
                                source={{
                                  uri: Icons.IC_RIGHT_CHEVRON,
                                }}
                              />
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>

                      <View style={style.valueamountContainer}>
                        {v2Quotes?.limits?.map((item, i) => {
                          return (
                            <View key={`${item.name} ${item.value}` + i}>
                              <Text style={style.text1}>{item.name}</Text>
                              <Text
                                style={[style.text2, {marginVertical: '2.5%'}]}>
                                {item.value}
                              </Text>
                            </View>
                          );
                        })}
                      </View>
                      {countryProductId == 1 && v2Quotes?.planType != '2' && (
                        <NoteBanner />
                      )}
                      {(countryProductId == 5
                        ? v2Quotes?.addons?.filter(
                            addon =>
                              addon.is_available &&
                              (addon.is_included || addon.is_selected),
                          ).length > 0
                        : v2Quotes?.addons?.filter(
                            addon =>
                              addon.is_available &&
                              (addon.is_included || addon.is_selected),
                          ).length > 0) && (
                        <View style={style.addonsContainer1}>
                          <View
                            style={{
                              width: '93%',
                              marginHorizontal: '3.5%',
                              marginVertical: '2.5%',
                            }}>
                            <TouchableOpacity
                              style={style.addonsContainer2}
                              onPress={() => setIsShowAddon(!isShowAddon)}>
                              <Text style={style.addonsText}>
                                {countryProductId == 5
                                  ? `Rider(${
                                      v2Quotes?.addons?.filter(
                                        addon =>
                                          addon.is_available &&
                                          (addon.is_included ||
                                            addon.is_selected),
                                      ).length && 's'
                                    })`
                                  : `Addons included(${
                                      v2Quotes?.addons?.filter(
                                        addon =>
                                          addon.is_available &&
                                          (addon.is_included ||
                                            addon.is_selected),
                                      ).length
                                    })`}
                              </Text>

                              <Image
                                style={[
                                  style.chevronImage,
                                  {tintColor: Colors.BLUE_D1},
                                ]}
                                resizeMode="contain"
                                source={{
                                  uri: !isShowAddon
                                    ? 'https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png'
                                    : 'https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png',
                                }}
                              />
                            </TouchableOpacity>
                          </View>

                          {isShowAddon && (
                            <>
                              {v2Quotes?.addons?.map((item, i) => {
                                return (
                                  item.is_available &&
                                  (item.is_included || item.is_selected) && (
                                    <View
                                      key={
                                        `${item.name} ${item.coverText}` + i
                                      }>
                                      <View style={style.addonsListContainer}>
                                        <Text style={style.addonsListText}>
                                          {item.name
                                            .toLowerCase()
                                            .includes('cover') ||
                                          !item.coverText
                                            ? item.name
                                            : `${item.name} Cover `}
                                          {`: ${item.coverText}`}
                                          {item?.termText
                                            ? ` Term : ${item.termText}`
                                            : ''}
                                        </Text>
                                        <Text style={style.addonPremiumText}>
                                          {item.premium > 0
                                            ? ' AED ' + item.premium
                                            : countryProductId == 5 &&
                                              item.is_included
                                            ? 'included'
                                            : 'Free'}
                                        </Text>
                                      </View>
                                    </View>
                                  )
                                );
                              })}

                              {v2Quotes?.addonPremium.id > 0 && (
                                <View style={style.totaladdonsPremium1}>
                                  <View style={style.greyline}></View>
                                  <View style={style.totaladdonsPremium2}>
                                    <Text style={style.totaladdonsPremiumText1}>
                                      {Strings.TOTAL_ADD_ONS}{' '}
                                    </Text>
                                    <Text style={style.totaladdonsPremiumText1}>
                                      {Strings.AED}{' '}
                                      {v2Quotes?.addonPremium.value}
                                    </Text>
                                  </View>
                                </View>
                              )}
                            </>
                          )}
                        </View>
                      )}
                    </View>
                  )}
                  {countryProductId == 2 && (
                    <TravelAddon
                      enquiryId={parentEnquiries?.enquiryId}
                      addCrossSellTravelHandler={addCrossSellTravelHandler}
                      isCrossSellErrorMsg={isCrossSellErrorMsg}
                      removeAddOnsHandler={removeAddOnsHandler}
                      v2Quotes={v2Quotes}
                      referralPlans={referralPlans}
                      enquiries={enquiries?.enquiries}
                      isCrossSellLoader={isCrossSellLoader}
                      flightNumberChangeHandler={flightNumberChangeHandler}
                      flightNumber={flightNumber}
                      typeValuesObject={typeValuesObject}
                    />
                  )}

                  {countryProductId == 5 &&
                    v2Quotes &&
                    v2Quotes?.insurerPartner?.map((singleInsurerPartner, i) => {
                      return (
                        singleInsurerPartner.certificateType == 'PARTNER' && (
                          <View
                            key={singleInsurerPartner.certificateType}
                            style={{margin: '2.5%'}}>
                            <InsurerPartnerBanner
                              onPress={() => {
                                setIsKnowMoreModalVisible(
                                  !isKnowMoreModalVisible,
                                );
                              }}
                              text={singleInsurerPartner.certificateText}
                              {...singleInsurerPartner}
                            />
                          </View>
                        )
                      );
                    })}

                  {countryProductId == 3 && (
                    <View>
                      {v2Quotes?.tabs?.map((tab, i) => {
                        if (tab.id !== 5 && tab.id !== 6) {
                          return;
                        }
                        return (
                          <View
                            style={{
                              borderWidth: 0.5,
                              borderColor: Colors.BLUE_D1,
                              width: '95%',
                              margin: '2.5%',
                              borderRadius: 10,
                            }}
                            key={tab.id}>
                            {tab.content.map((singleContent, i) => {
                              return (
                                <View
                                  key={singleContent.name + i}
                                  style={style.contentText}>
                                  <Text
                                    style={[
                                      style.includedText,
                                      {
                                        fontSize: 14,
                                        fontWeight: '500',
                                      },
                                    ]}>
                                    {tab.id !== 5
                                      ? singleContent.name
                                      : 'List of mandatory documents required'}
                                  </Text>
                                  <View style={{marginBottom: '2.5%'}}>
                                    {singleContent.subGroups.map(
                                      (subGroup, i) => {
                                        return (
                                          <View key={subGroup.name + i}>
                                            {(hasHTMLContent(subGroup?.name)
                                              ? true
                                              : subGroup?.name?.trim()) && (
                                              <View
                                                style={{flexDirection: 'row'}}>
                                                <Text style={style.text2}>
                                                  {subGroup.name}
                                                </Text>
                                              </View>
                                            )}
                                            {subGroup.features.map(
                                              (feature, i) => {
                                                return (
                                                  <View
                                                    key={feature.value + i}
                                                    style={{
                                                      flexDirection: 'row',
                                                      marginVertical: '2.5%',
                                                    }}>
                                                    {!hasHTMLContent(
                                                      feature.value,
                                                    ) && (
                                                      <Text
                                                        style={{
                                                          fontWeight: '900',
                                                          marginLeft: '5%',
                                                          marginRight: '1%',
                                                          color: Colors.V2_Text,
                                                        }}>
                                                        {'\u2022'}
                                                      </Text>
                                                    )}
                                                    <View>
                                                      {!hasHTMLContent(
                                                        feature.value,
                                                      ) ? (
                                                        <Text
                                                          style={[
                                                            style.text1,
                                                            tab.id !== 5 &&
                                                              countryProductId ==
                                                                3 && {
                                                                color:
                                                                  Colors.V2_Text,
                                                                fontWeight:
                                                                  '500',
                                                              },
                                                          ]}>
                                                          {feature.value}
                                                        </Text>
                                                      ) : (
                                                        <RenderHTML
                                                          baseStyle={
                                                            style.baseStyle
                                                          }
                                                          tagsStyles={
                                                            style.tagsStyles
                                                          }
                                                          contentWidth={400}
                                                          source={{
                                                            html: feature.value,
                                                          }}
                                                        />
                                                      )}
                                                    </View>
                                                  </View>
                                                );
                                              },
                                            )}
                                          </View>
                                        );
                                      },
                                    )}
                                  </View>
                                </View>
                              );
                            })}
                          </View>
                        );
                      })}
                    </View>
                  )}

                  {/* MAF Start */}
                  {enquiries &&
                    !!v2Quotes?.isMAFEnabled &&
                    ((isMafShown && isAlreadyMafAvailabale) ||
                    isAlreadyMafAvailabale ? (
                      <View
                        style={{
                          marginHorizontal: '2.5%',
                          marginVertical: '5%',
                        }}>
                        <View>
                          <TouchableOpacity
                            style={style.signDigitalButtonSuccess}
                            onPress={() => {
                              onViewFilledFormHandler();
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <Image
                                style={style.signDigitalIcon}
                                resizeMode="contain"
                                source={Icons.IC_CHECK}
                              />
                              <Text
                                style={{
                                  fontSize: 14,
                                  fontWeight: '600',
                                  color: Colors.GREEN,
                                }}>
                                {Strings.MAF_SIGNED_SUCCESSFULLY}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginHorizontal: '2.5%',
                          }}>
                          <TouchableOpacity
                            onPress={() => {
                              onDownloadSignedHandler('form');
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <Image
                                style={style.signDigitalIcon}
                                resizeMode="contain"
                                source={Icons.IC_DOWNLOAD}
                              />
                              <Text
                                style={{
                                  fontSize: 14,
                                  fontWeight: '500',
                                  color: Colors.V2_Text,
                                }}>
                                {Strings.DOWNLOAD}
                              </Text>
                            </View>
                          </TouchableOpacity>
                          {!isPlanTermHayah ? (
                            <TouchableOpacity
                              onPress={() => {
                                onDeleteSignedHandler('form');
                              }}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                }}>
                                <Image
                                  style={style.signDigitalIcon}
                                  resizeMode="contain"
                                  source={Icons.IC_CROSS}
                                />
                                <Text
                                  style={{
                                    fontSize: 14,
                                    fontWeight: '500',
                                    color: Colors.V2_Text,
                                  }}>
                                  {Strings.REMOVE}
                                </Text>
                              </View>
                            </TouchableOpacity>
                          ) : null}
                        </View>
                      </View>
                    ) : (
                      <View>
                        <View
                          style={{
                            marginHorizontal: '2.5%',
                            marginVertical: '5%',
                          }}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontWeight: '500',
                              color: Colors.BLUE_HEADER,
                            }}>
                            {Strings.MEDICAL_APPLICATION_FORM}
                          </Text>
                        </View>
                        <View>
                          <TouchableOpacity
                            style={style.signDigitalButton}
                            onPress={() => {
                              onViewFilledFormHandler();
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <Image
                                style={style.signDigitalIcon}
                                resizeMode="contain"
                                source={Icons.IC_DOWNLOAD2}
                              />
                              <Text style={style.text3}>
                                {Strings.DOWNLOAD_FORM}
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                        {v2Quotes?.isDigitalSignature ? (
                          <>
                            <View
                              style={{
                                justifyContent: 'center',
                                alignItems: 'center',
                              }}>
                              <Text
                                style={{
                                  fontSize: 14,
                                  fontWeight: '600',
                                  color: Colors.V2_Text,
                                }}>
                                {Strings.OR}
                              </Text>
                            </View>
                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <TouchableOpacity
                                style={[
                                  style.signDigitalButton,
                                  {width: '80%'},
                                ]}
                                onPress={() => {
                                  setModalVisible(true);
                                  setDigitalSignCallFrom('form');
                                }}>
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                  }}>
                                  <Image
                                    style={style.signDigitalIcon}
                                    resizeMode="contain"
                                    source={Icons.IC_PEN}
                                  />
                                  <Text style={style.text3}>
                                    {Strings.SIGN_DIGITALLY}
                                  </Text>
                                </View>
                              </TouchableOpacity>
                              <View>
                                <ToolTip
                                  isToolTipShow={isToolTipShow}
                                  setIsToolTipShow={setIsToolTipShow}
                                  text={tooltip}>
                                  <Image
                                    style={style.informationIcon}
                                    resizeMode="contain"
                                    source={Icons.IC_INFORMATION}
                                  />
                                </ToolTip>
                              </View>
                            </View>
                          </>
                        ) : null}
                      </View>
                    ))}

                  {error && (
                    <Text
                      style={{
                        margin: '2.5%',
                        color: Colors.RED1,
                      }}>
                      {error}
                    </Text>
                  )}

                  {/* MAF END */}

                  {countryProductId != 17 &&
                    v2Quotes?.addons &&
                    v2Quotes?.addons?.filter(addOn => addOn.premium > 0)
                      .length > 0 &&
                    v2Quotes?.addons.filter(item => {
                      return !item.is_included;
                    }).length > 0 && (
                      <>
                        <RenderRecommendedAddOnHeader
                          countryProductId={countryProductId}
                        />
                        <View style={style.RecommendedAddOnsContainer}>
                          {v2Quotes?.addons
                            .filter(item => {
                              return !item.is_included;
                            })
                            ?.map((item, index) => {
                              return (
                                <RenderSelected
                                  addOn={item}
                                  key={`${item} ` + index}
                                />
                              );
                            })}
                        </View>
                      </>
                    )}
                  {countryProductId == 1 && selectedOption && (
                    <View style={{margin: '2.5%'}}>
                      <Text style={style.RecommendedAddOnsText3}>
                        {Strings.RECOMMENDED_INSURANCE_PLANS}
                      </Text>
                    </View>
                  )}
                  {countryProductId == 1 && selectedOption && (
                    <View style={style.insurerCardContainer2}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: '100%',
                        }}>
                        <View
                          style={{
                            width: '40%',
                          }}>
                          <Image
                            style={style.providerLogo}
                            source={{
                              uri: `${selectedOption?.providerLogo}`,
                            }}
                          />
                        </View>
                        <View
                          style={{
                            width: '60%',
                          }}>
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              flexWrap: 'wrap',
                              width: '95%',
                            }}>
                            <View>
                              <Text
                                style={{
                                  fontSize: 13,
                                  fontWeight: '700',
                                  color: Colors.V2_Text,
                                }}>
                                {Strings.HOME_INSURANCE}
                              </Text>
                              <TouchableOpacity
                                style={style.viewpolicywordingContainer}>
                                <Text
                                  onPress={() => {
                                    Linking.canOpenURL(
                                      selectedOption?.tncDocUrl,
                                    )
                                      .then(supported => {
                                        if (supported) {
                                          Linking.openURL(
                                            selectedOption?.tncDocUrl,
                                          );
                                        }
                                      })
                                      .catch(err => console.log(err));
                                  }}
                                  style={style.termsconditionsText}>
                                  {Strings.TNC}
                                </Text>
                                <Image
                                  style={{
                                    height: 8,
                                    width: 8,
                                    marginTop: 3,
                                  }}
                                  resizeMode="contain"
                                  source={Icons.IC_RIGHT_CHEVRON}
                                />
                              </TouchableOpacity>
                            </View>
                          </View>
                        </View>
                      </View>

                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '600',
                          color: '#D0D3D7',
                        }}>
                        {Strings.SELECT_COVER}
                      </Text>
                      {selectedOption && (
                        <View style={style.coverContents}>
                          <View style={{width: '60%'}}>
                            <DropdownCheckout
                              placeholder="Select cover"
                              options={crossSellOptions}
                              getValue={handleSelect}
                              value={referalDropdownSelectedOption}
                            />
                          </View>
                          <View
                            style={{
                              width: '30%',
                              height: '90%',
                              paddingTop: '2%',
                            }}>
                            <OutlineButton
                              onPress={() => {
                                referralHandler(
                                  referalDropdownSelectedOption?.isActive,
                                );
                              }}
                              type={
                                referalDropdownSelectedOption?.isActive
                                  ? 'success'
                                  : 'danger'
                              }>
                              <View>
                                <Text
                                  style={{
                                    color:
                                      referalDropdownSelectedOption?.isActive
                                        ? Colors.GREEN
                                        : Colors.RED1,
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    fontSize: 12,
                                  }}>
                                  {referalDropdownSelectedOption?.isActive
                                    ? '✓ '
                                    : '+ '}
                                  {
                                    referalDropdownSelectedOption?.payableAmount
                                      ?.unit
                                  }{' '}
                                  {
                                    referalDropdownSelectedOption?.payableAmount
                                      ?.value
                                  }
                                </Text>
                                <Text
                                  style={{
                                    color:
                                      referalDropdownSelectedOption?.isActive
                                        ? Colors.GREEN
                                        : Colors.RED1,
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    fontSize: 12,
                                  }}>
                                  {
                                    referalDropdownSelectedOption
                                      ?.paymentFrequency?.unit
                                  }
                                </Text>
                              </View>
                            </OutlineButton>
                          </View>
                        </View>
                      )}
                    </View>
                  )}

                  <TouchableOpacity
                    onPress={() => {
                      let temArray = [...whichTabVisible];

                      if (whichTabVisible.includes(validFirstKeyName)) {
                        temArray = temArray.filter(
                          presentTab => presentTab != validFirstKeyName,
                        );
                      } else {
                        temArray.push(validFirstKeyName);
                      }
                      setWhichTabVisible(temArray);
                    }}>
                    <View style={style.contentLabel}>
                      <Text style={style.includedText}>
                        {validFirstKeyName}
                      </Text>
                      <Image
                        style={[
                          style.chevronImage,
                          {tintColor: Colors.BLUE_D1},
                        ]}
                        resizeMode="contain"
                        source={{
                          uri: whichTabVisible.includes(validFirstKeyName)
                            ? 'https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png'
                            : 'https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png',
                        }}
                      />
                    </View>
                  </TouchableOpacity>

                  {whichTabVisible.includes(validFirstKeyName) && (
                    <View style={style.contentText}>
                      {parentEnquiries &&
                        validFirstKeyData &&
                        validFirstKeyData.map(item => {
                          if (item.value) {
                            return (
                              <View
                                key={item.title}
                                style={{marginBottom: '2.5%'}}>
                                <Text style={style.text1}>{item.title}</Text>
                                <Text
                                  style={[
                                    style.text2,
                                    {marginVertical: '2.5%'},
                                  ]}>
                                  {item?.value}
                                </Text>
                              </View>
                            );
                          }
                        })}
                    </View>
                  )}
                  {[2, 3, 5, 6].includes(+countryProductId) &&
                    proposerFormData.length > 0 &&
                    proposerFormData.map((singleProposerFormData, i) => {
                      singleProposerFormData?.membersData;
                      return (
                        singleProposerFormData?.membersData?.length > 0 && (
                          <ProposalForm
                            proposerFormData={singleProposerFormData}
                          />
                        )
                      );
                    })}

                  {v2Quotes?.tabs?.map((tab, i) => {
                    let invalidTabIdsForHealth = [4, 5, 6];
                    if (
                      countryProductId == 3 &&
                      invalidTabIdsForHealth.includes(+tab.id)
                    ) {
                      return;
                    }
                    return (
                      <View key={tab.id}>
                        <TouchableOpacity
                          onPress={() => {
                            let temArray = [...whichTabVisible];
                            if (whichTabVisible.includes(tab.name)) {
                              temArray = temArray.filter(
                                presentTab => presentTab != tab.name,
                              );
                            } else {
                              temArray.push(tab.name);
                            }
                            setWhichTabVisible(temArray);
                          }}>
                          <View style={style.contentLabel}>
                            <Text style={style.includedText}>{tab.name}</Text>
                            <Image
                              style={[
                                style.chevronImage,
                                {tintColor: Colors.BLUE_D1},
                              ]}
                              resizeMode="contain"
                              source={{
                                uri: whichTabVisible.includes(tab.name)
                                  ? 'https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png'
                                  : 'https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png',
                              }}
                            />
                          </View>
                        </TouchableOpacity>

                        {whichTabVisible.includes(tab.name) &&
                          tab?.content?.map((singleContent, i) => {
                            return (
                              <View
                                key={singleContent.name + i}
                                style={style.contentText}>
                                <Text
                                  style={{
                                    fontSize: 15,
                                    fontWeight: '600',
                                    color: Colors.BLUE_D1,
                                    marginVertical: '2.5%',
                                  }}>
                                  {singleContent.name}
                                </Text>
                                <View
                                  style={[
                                    style.greyline,
                                    {
                                      marginBottom: '2.5%',
                                      marginTop: '2.5%',
                                    },
                                  ]}></View>
                                {singleContent?.subGroups?.map(
                                  (subGroup, i) => {
                                    return (
                                      <View key={subGroup.name + i}>
                                        {subGroup?.name && (
                                          <View style={{flexDirection: 'row'}}>
                                            <Text style={style.text2}>
                                              {subGroup.name}
                                            </Text>
                                          </View>
                                        )}
                                        {subGroup.features.map((feature, i) => {
                                          return (
                                            <View
                                              key={feature.value + i}
                                              style={{
                                                flexDirection: 'row',
                                                marginVertical: '2.5%',
                                              }}>
                                              {!hasHTMLContent(
                                                feature.value,
                                              ) && (
                                                <Text
                                                  style={{
                                                    fontWeight: '900',
                                                    color: Colors.V2_Text,
                                                  }}>
                                                  {'\u2022'}
                                                </Text>
                                              )}
                                              <View
                                                style={{
                                                  marginHorizontal: '2.5%',
                                                }}>
                                                {!hasHTMLContent(
                                                  feature.value,
                                                ) ? (
                                                  <Text style={style.text1}>
                                                    {feature.value}
                                                  </Text>
                                                ) : (
                                                  <RenderHTML
                                                    baseStyle={style.baseStyle}
                                                    tagsStyles={
                                                      style.tagsStyles
                                                    }
                                                    contentWidth={400}
                                                    source={{
                                                      html: feature.value,
                                                    }}
                                                  />
                                                )}
                                              </View>
                                            </View>
                                          );
                                        })}
                                      </View>
                                    );
                                  },
                                )}
                              </View>
                            );
                          })}
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            </View>
            {startTimer && (
              <Timer
                onTimerEnds={() => {
                  setStartTimer(false);
                  setResetTimer(!resetTimer);
                  onRefresh();
                }}
                timeInSeconds={300}
                startTimer={startTimer}
                resetTimer={resetTimer}
              />
            )}

            {blockedReasonHtml && (
              <BlockReasonBanner html={blockedReasonHtml} />
            )}
            {isPaymentButtonVisible && (
              <View style={style.payButtonContainer}>
                <ButtonWithStaticIconCheckout
                  onPress={() => {
                    console.log('Payment button pressed');
                    paymentHanlder();
                  }}
                  disabled={
                    isPaymentButtonDisabled ||
                    startTimer ||
                    isPaymentRequestLoader ||
                    (enquiries && !!v2Quotes?.isMAFEnabled
                      ? isMAFConditionFulfilled
                      : false)
                  }
                  title={`PAY ${v2Quotes?.payableAmount?.unit} ${finalPayableAmount}`}
                />
              </View>
            )}
            {isReferralRequestButtonVisible && (
              <View style={style.payButtonContainer}>
                <ButtonWithStaticIconCheckout
                  onPress={() => {
                    reportPaymentLinkRequestHandler();
                  }}
                  disabled={
                    +countryProductId === 3 ? isRequestSent?.success : true
                  }
                  title={`Request Payment Link`}
                />
              </View>
            )}
          </View>
        </SafeAreaView>
      )}
    </>
  );
};

export default Checkout;
