import { isAfter, isBefore, parse, setHours, subMonths } from 'date-fns';
import { defaultTo, groupBy, isEmpty } from 'lodash';
import React, { memo, useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  convertToType,
  getSubmittedText,
  getValidFormState,
  setSectionUuid,
  processForm,
} from '../../helper/form.helper';
import {
  CHECK_EMAIL_FIELD,
  COPY_ADDRESS,
  COUNTRY_PRODUCT_IDS,
  ELIGIBLE_FIELD_IDS_7, ELIGIBLE_FIELD_IDS_8,
  ELIGIBLE_FIELD_IDS_8_NBQ,
  EVENT_ACTION,
  EVENT_NAME,
  FIELD_DATATYPE,
  FIELD_ID_INVESTMENT,
  FIELD_ID_OTHER_THAN_1597,
  FORM_ERROR_MSG,
  MAGNUM_ERROR_MSG,
  NBQ_PRODUCTS,
  OTHER_OPTION,
  PRODUCT_ID_WITH_DIGITAL_SIGN,
  PRODUCT_WITH_MEMBER,
  SINGLE_ENQURY_TAB_STEPS_PRODUCT,
  SUPPLIER_ID,
} from '../../lib/constant';
import { PRE_PAYMENT_CAR_NOTES } from '../../lib/string';
import {
  isDataSame,
  isLeadPosp,
  isValueExists,
  openUrl,
  scrollingStatus,
} from '../../lib/utils';
import {
  callScreenData,
  deleteDoc,
  postOcrLogData,
  saveDataInEnquiry,
  sendNBQEmail,
} from '../../services/common.service';
// import './FormContainer.css'
import { addEnquiryToStore, addFallBackPlan, setWarningToField, updateEnquiry } from '../../store/reducers/enquiry.reducer';
import {
  addScreenFormDataToStore,
  clearOcrLog,
  failureGetScreen,
  loadingGetScreen,
} from '../../store/reducers/form.reducer.';
import NoDataFound from '../errorPage/NoData/NoDataFound';
import Loader from '../loader/Loader';
import EligiblePopup from '../modals/EligibleModal/EligiblePopup';
import MafConfirmation from '../modals/mafModal/MafConfirmation';
import Notice from '../note/note';
import FormSkeleton from '../skeleton/form/formSkeleton';
import Form from './Form/Form';
import MagnumGo from './magnumGo/MagnumGo';
import Steps from './steps/Steps';
import SubmitBtn from './submitBtn/SubmitBtn';
import Tabs from './tabs/Tabs';
import { getPathFromFieldId } from '../../helper/upload.helper';
import { View, Dimensions } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import createStyles from './style';
import UploadAlert from '../alert/uploadAlert/UploadAlert';
import { useNavigation } from '@react-navigation/native';
import AppNav from '../../../../../../config/AppNav';
import URLUtils from '../../../../../../utilities/URLUtils';
import PostProposalContent from '../postProposal/PostProposalContent';
import Header from '../header/Header';

function FormContainer({ callEnquiry, onReload, url }) {
  const dispatch = useDispatch();
  const { enquiryData = [], plans = {}, indianIp = null, isOcrLoading = false, warningFieldData = null } = useSelector(state => state.enquiry);
  const { isLoading: isScreenLoading, isErrorInForm, ocrLog = [] } = useSelector(state => state.form);
  const styles = useMemo(() => createStyles(), []);
  const { isInternalIp } = indianIp;
  const enquiry = enquiryData?.[0] ?? {};

  const {
    proposals = null,
    countryProductId = null,
    enquiryId = null,
    bookingStatus = null,
    magnumGo = null,
    planId = null,
    supplierId = null,
    userId = null,
  } = enquiry;


  const [steps, setSteps] = useState([]);
  const [tabs, setTabs] = useState([]);
  const [form, setForm] = useState({});

  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const [digitalSignatureUrls, setDigitalSignatureUrls] = useState('');
  const [isMAfConfirmation, setIsMAfConfirmation] = useState(false);
  const [hasFormError, setHasFormError] = useState(false);
  const [eligiblePopup, setEligiblePopup] = useState(false);
  const [showEmailBtn, updateEmailBtn] = useState(false);

  const formRef = useRef();
  const [magnumUrl, setMagnumUrl] = useState(url);
  const scrollViewRef = useRef();

  useEffect(
    () => {
      if (!proposals?.tabs) { return; }

      let isAnyTabActive = proposals.tabs.some(tab => tab.isCurrent);
      if (!isAnyTabActive) { return; }

      const tabWithName = getTabName(proposals.tabs);

      const tabsArray = getTabs(tabWithName);
      setTabs(tabsArray);

      const groupingOfTabs = groupBy(tabWithName, 'tabName');

      for (const tabName in groupingOfTabs) {
        const group = groupingOfTabs[tabName];
        const currentIndex = group.findIndex(item => item.isCurrent);
        for (let i = 0; i < group.length; i++) {
          group[i].isEditable = i <= currentIndex;
          group[i].id = i;
        }
      }

      setSteps(groupingOfTabs);

    },
    [proposals]
  );

  useEffect(() => {
    (async () => {
      const finalUrl = await URLUtils.createWebUrl(url);
      setMagnumUrl(finalUrl);
    })();
  }, []);


  useEffect(
    () => {
      if (tabs.length === 0 || Object.keys(steps).length === 0) { return; }
      const activeTabSteps = findActiveTab();

      let activeTab = activeTabSteps?.find(step => step.isCurrent);

      if (activeTab) {
        const { enquiryId = null, stepId = null, error = false } = activeTab;

        if (!error && enquiryData) {
          handleScreenRenderApi(
            {
              ...proposals?.config?.params,
              enquiryId,
              stepId,
            }
          );
        }
      }

    },
    [steps, tabs]
  );

  useEffect(
    () => {
      if (warningFieldData?.fieldId) {
        setTimeout(() => {
          if (formRef?.current) {
            const path = getPathFromFieldId(warningFieldData?.fieldId, formRef?.current?.getFormState());
            if (path) {
              scrollToTheErrorElement(path, ' blink--effect');
              dispatch(setWarningToField(null));
            }
          }
        }, 500);

      }
    },
    [formRef?.current]
  );

  function getTabs(steps) {
    const tabs = [];

    const activeTabIndex = steps?.findIndex(step => step.isCurrent);

    steps?.forEach(
      (tab, index) => {
        if (tabs.some(t => t.tabId == tab.tabId)) { return; }
        tabs.push(
          {
            name: tab.tabName,
            isActive: steps[activeTabIndex].tabId === tab.tabId,
            isTouched: steps[activeTabIndex].tabId === tab.tabId,
            isEditable: activeTabIndex >= index,
            enquiryId: tab.enquiryId,
            id: index,
            stepId: tab.stepId,
            error: false,
            isDisable: tab.isDisable || index > activeTabIndex + 1 ? true : false || false,
          }
        );
      }
    );

    return tabs;
  }

  function getTabName(tabs) {
    return tabs.map(
      (tab, idx) => {
        const relationship = enquiryData.find(enquiry => enquiry.enquiryId === tab.enquiryId).relationship;

        let name = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 && tab.subType === 'HAYAH_MAGNUM'
          ? 'Magnum'
          : relationship.displayName;
        return {
          ...tab,
          tabName: name,
          tabId: `${tab.enquiryId}_${name}`,
        };
      }
    );
  }

  const findActiveTab = useCallback(
    () => {
      const activeTab = tabs.find(tab => tab.isActive);
      return steps[activeTab?.name];
    },
    [steps, tabs]
  );

  async function handleScreenRenderApi(param) {
    try {
      let url = proposals.config.url;
      dispatch(loadingGetScreen());
      const data = await callScreenData(param, url);
      const form = { ...data, sections: setSectionUuid(data.sections) };
      if (NBQ_PRODUCTS.includes(countryProductId) && param.supplierId === SUPPLIER_ID.NBQ && isInternalIp) {
        updateEmailBtn(true);
      }

      if (NBQ_PRODUCTS.includes(countryProductId) && param.supplierId === SUPPLIER_ID.NBQ) {
        processForm(form, {
          countryProductId,
          isInternalIp,
          supplierId: param.supplierId,
        });
      }
      if (CHECK_EMAIL_FIELD.includes(countryProductId)) {
        processForm(form, {
          countryProductId,
          isInternalIp,
          isEmailHasValue: isValueExists(enquiry?.email),
        });
      }
      setForm(form);
      dispatch(addScreenFormDataToStore(form));
    } catch (e) {
      dispatch(failureGetScreen());
      console.error('getting error while fetching screen render data', e);
    }
  }

  function handleMafConfirmation(status) {
    setIsMAfConfirmation(status);
  }

  function checkForFieldChanges(formState) {
    let mafUrls = [];
    if (enquiry[`${planId}illustrationSignedPdfUrls`]
      || enquiry[`${planId}signedMedicalApplicationUrls`]
      || enquiry[`${planId}medicalApplicationUrls`]
      || enquiry[`${planId}illustrationPdfUrls`]
      || enquiry[`${supplierId}signedMedicalApplicationUrls`]
      || enquiry[`${supplierId}clippedDigitalSignatureUrls`]
      || enquiry['medicalApplicationUrls']
    ) {
      const activeTabEnquiryId = tabs?.find(item => item?.isActive)?.enquiryId;
      const matchingEnquiry = enquiryData?.find(item => item?.enquiryId === activeTabEnquiryId) || enquiry;

      let isFieldChanged;
      if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4
        && supplierId === 89 && planId === 1597
      ) {
        isFieldChanged = Object.entries(formState)
          .filter(([key]) => FIELD_ID_INVESTMENT.includes(key))
          .some(
            ([key, data]) => {
              if (!(key in matchingEnquiry)) {
                return data.value !== null;
              }
              return isDataSame(matchingEnquiry[key], data.value);
            });
      } else {
        // case :1 check enquiry data and form data are same or not.
        // case: 2 if enquiry data is not present, then a check form formState key is empty or not.
        const filteredFormState = Object.entries(formState)
          .filter(([key]) => !FIELD_ID_OTHER_THAN_1597.includes(key));
        isFieldChanged = filteredFormState
          .some(
            ([key, data]) => {
              if (!(key in matchingEnquiry)) {
                // If the key isn't in enquiry and formState's value is null
                return data.value !== null;
              }
              return isDataSame(matchingEnquiry[key], data.value);
            });
      }

      if (isFieldChanged) {
        if (enquiry[`${planId}illustrationSignedPdfUrls`]) {
          mafUrls.push(enquiry[`${planId}illustrationSignedPdfUrls`]?.[0]);
        }
        if (enquiry[`${planId}signedMedicalApplicationUrls`]?.[0]) {
          mafUrls.push(enquiry[`${planId}signedMedicalApplicationUrls`]?.[0]);
        }
        if (enquiry[`${planId}medicalApplicationUrls`]?.[0]) {
          mafUrls.push(enquiry[`${planId}medicalApplicationUrls`]?.[0]);
        }
        if (enquiry[`${supplierId}signedMedicalApplicationUrls`]) {
          mafUrls.push(enquiry[`${supplierId}signedMedicalApplicationUrls`]?.[0]);
        }
        if (enquiry[`${supplierId}clippedDigitalSignatureUrls`]) {
          mafUrls.push(enquiry[`${supplierId}clippedDigitalSignatureUrls`]?.[0]);
        }
        if (enquiry[`${planId}illustrationPdfUrls`]) {
          mafUrls.push(enquiry[`${planId}illustrationPdfUrls`]?.[0]);
        }
      }
      setDigitalSignatureUrls(mafUrls);
    }
    return mafUrls;
  }

  /**
   * @desc: This function will scroll to the error element.
   * @param {String} errorPath
   */
  function scrollToTheErrorElement(errorPath) {
    const fieldRef = formRef.current?.getFieldRef()?.current?.[errorPath]?.current;
    
    if (!fieldRef || !scrollViewRef.current) {
      console.warn('Unable to scroll to error element: refs not available');
      return;
    }

    try {
      fieldRef.measure((fx, fy, width, height, px, py) => {
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollTo({ y: py - 100, animated: true });
        }
      });
    } catch (error) {
      console.error('Error scrolling to element:', error);
    }
  }


  const handleSendEmail = async () => {
    try {
      // PL: NBQ
      if (isInternalIp && NBQ_PRODUCTS.includes(countryProductId)) {
        const res = await sendNBQEmail();
        return res && res.data;
      }
    } catch (error) {
      console.error('[handleSendEmail] Error: ', error);
      return { message: 'Unable to send email', error: true };
    }
  };

  const handleProceedBtn = async () => {

    if (!formRef.current && showEmailBtn) { return; }
    //stopping from proceeding when ocrApi is running in the background
    if (isOcrLoading) {
      setHasFormError('Fetching your details, Please Wait...');
      return;
    } else {
      setHasFormError(false);
    }

    let isEligiblePopup = false;

    const formState = formRef.current.getFormState();
    const { hasError, firstErrorPath } = formRef.current.validateAllField();

    if (hasError) {
      setHasFormError('Please fill all the required fields');

      if (firstErrorPath) { scrollToTheErrorElement(firstErrorPath); }
      return;

    } else {
      setHasFormError(false);
    }

    //if a digital signature is present, then we'll check for the proposal changes,
    // and then we'll show the confirmation modal.
  if (!bookingStatus && (PRODUCT_ID_WITH_DIGITAL_SIGN.includes(countryProductId) || (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && planId === 2360))) {

      let isFormDataChanged = checkForFieldChanges(formState);
      if (isFormDataChanged.length) {
        handleMafConfirmation(true);
        return;
      }
    }
    isEligiblePopup = checkForEligibility(formState);
    if (isEligiblePopup) {
      scrollingStatus(true);
      setEligiblePopup(isEligiblePopup);
      return;
    }
    onProceed(true);
  };

  /**
   * @desc: This function will check the eligibility of the form if form should proceed or open popup.
   * @return {boolean}
   * @param {Object} formState
   */

  function checkForEligibility(formState) {
    let isEligible = false;
    let isEligibleRes = [];
    Object.entries(formState)
      .forEach(
        ([fieldId, field]) => {
          const { value: fieldValue } = field;

          if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_7 && [26, 27].includes(supplierId)) {
            if (ELIGIBLE_FIELD_IDS_7.includes(fieldId)) {
              isEligible = isFieldEligible(fieldId, fieldValue, formState);
              isEligibleRes.push(isEligible);
            }
          }

          if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_8 && [26, 27].includes(supplierId)) {
            if (ELIGIBLE_FIELD_IDS_8.includes(fieldId)) {
              isEligible = isFieldEligible(fieldId, fieldValue, formState);
              isEligibleRes.push(isEligible);
            }
          }
          if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_8 && [SUPPLIER_ID.NBQ].includes(supplierId)) {
            if (ELIGIBLE_FIELD_IDS_8_NBQ.includes(fieldId)) {
              isEligible = isFieldEligible(fieldId, fieldValue, formState);
              isEligibleRes.push(isEligible);
            }
          }
        });
    return isEligibleRes.length ? isEligibleRes.some(item => item === true) : false;
  }

  /**
   * @desc: This function will check the eligibility of the form based on the fieldId.
   * @param {string} fieldId
   * @param {any} fieldValue
   * @param {Object} formState
   * @return {boolean}
   */
  function isFieldEligible(fieldId, fieldValue, formState) {

    const companyValue = formState?.companyId?.value;
    const compnayId = typeof companyValue === 'object'
      ? companyValue.id
      : companyValue;

    const income = formState?.income?.value;

    switch (fieldId) {
      case 'income':
        const product7 = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_7 && supplierId === 27 && income < 50000;
        const product8 = (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_8 && supplierId != SUPPLIER_ID.NBQ && income < 6000);
        const product8_nbq = (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_8 && supplierId === SUPPLIER_ID.NBQ && parseInt(income) < 8000);

        if (product8_nbq) {
          return true;
        } else if ((product7 || product8) && compnayId) {
          return compnayId === OTHER_OPTION('compnayId').id;
        }
        return false;

      case 'employmentType':
        return typeof fieldValue === 'object' ? fieldValue.id === 2 : fieldValue === 2;

      case 'industryTypeDD':
        return fieldValue?.isApplicable === 0;

      case 'companyId':
        return fieldValue?.isApplicable === 0 || fieldValue?.id === OTHER_OPTION('companyId').id;

      case 'hasUaeIncomeAccount':
        return typeof fieldValue === 'object' ? fieldValue.id === 0 : fieldValue === 0;

      case 'hasAnotherActiveApplication':
        return typeof fieldValue === 'object' ? fieldValue.id !== 0 : fieldValue !== 0;

      case 'hasExistingCardDD':
        return typeof fieldValue === 'object' ? fieldValue.id === 1 : fieldValue === 1;

      case 'currentExperience':

        let month = 3;

        if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_8
          && income && (income >= 60000 && income <= 99999)) {
          if (compnayId && compnayId === OTHER_OPTION('companyId').id) {
            month = 6;
          }
        }
        const dateFrom = setHours(new Date(), 0);
        const dateTo = subMonths(dateFrom, month);
        let dateCheck = fieldValue ? parse(fieldValue, 'dd/MM/yyyy', new Date()) : null;
        return (isAfter(dateCheck, dateTo) && isBefore(dateCheck, dateFrom));
      case 'hasReturnedChequeDD':
      case 'hasOverdueBillsDD':
      case 'varianceInSalaryDD':
        return typeof fieldValue === 'object' ? fieldValue.id === 1 : fieldValue === 1;
      case 'hasUaeIncomeAccount':
        return typeof fieldValue === 'object' ? fieldValue.id === 0 : fieldValue === 0;
      case 'aecbScoreDD':
        if (fieldValue) {
          const value = typeof fieldValue === 'object' ? parseInt(fieldValue.value) : parseInt(fieldValue);
          return value < 600;
        }
        return false;
      default:
        return false;
    }
  }

  // function to delete the maf urls in case of the proposal changes.
  // and user opted for the new changes.
  async function deleteMafUrls() {
    let urls = digitalSignatureUrls.map(doc => doc.url);
    let payload = {
      enquiryId: enquiryId,
      docUrls: urls,
    };
    let isDeleted = false;
    try {
      await deleteDoc(payload);
      isDeleted = true;
    } catch (e) {
      console.error('error while deleting the maf urls', e);
    }
    return isDeleted;
  }

  async function onProceed(status) {
    // status: true -> proceed with new changes;
    // status: false -> proceed with old changes;
    if (status && digitalSignatureUrls.length) {
      let isMAfDeleted = await deleteMafUrls();

      if (!isMAfDeleted) {
        setHasFormError('Error while deleting the MAF urls');
        return;
      }

    }
    const formState = formRef.current.getFormState();
    const constraints = formRef.current.getConstraints();

    const errorCheck = setFormErrorBasedOnFields(formState);
    if (errorCheck.error) {
      setHasFormError(errorCheck.errorText);
      return;
    }

    //filter the fields that are valid.
    let _validFormState = getValidFormState(formState, constraints);

    let payload =
      Object.entries(_validFormState)
        .reduce((acc, [fieldId, field]) => {
          const fieldPayload = createPayload(fieldId, field, status);
          //add payloadFields data
          if (typeof field?.value === 'object' && field?.value?.payloadFields) {
            for (let key in field?.value?.payloadFields) {
              if (field?.value?.payloadFields?.hasOwnProperty(key)) {
                acc[key] = field?.value?.payloadFields?.[key];
              }
            }
          }
          if ((isValueExists(fieldPayload) || field?.hasOwnProperty('defaultValue'))) {
            acc[fieldId] = fieldPayload;
          }
          return acc;
        },
          {}
        );

    handleMafConfirmation(false);

    let isCopyMemberAddressDD = formState.copyMemberAddressDD?.value;
    let DataToBeCopiedToMemberAddress = {};
    // creating an object to copy the data to the member address.
    if (isCopyMemberAddressDD) {
      Object.entries(formState).forEach(([fieldId, field]) => {
        if (COPY_ADDRESS.includes(fieldId)) {
          DataToBeCopiedToMemberAddress[fieldId] = field.value;
        }
      });
    }

    try {
      const { params } = form.nextButton.action;
      setIsLoading(true);

      // if ocrLog is present, then we will create a payload for the ocrLog.
      if (ocrLog.length) {
        await createPayloadForOcrLog();
      }

      let updatedPayload = {};
      if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && planId === 2360) {
        const activeTabEnquiryId = tabs?.find(item => item?.isActive)?.enquiryId;
        const matchingEnquiry = enquiryData?.find(item => item?.enquiryId === activeTabEnquiryId) || enquiry;

        if (params?.enquiryId) {
            if (matchingEnquiry && payload) {
              updatedPayload = Object.keys(payload).reduce((acc, fieldId) => {
                  const payloadValue = payload[fieldId];
                  let selectedEnqValue = matchingEnquiry?.[fieldId];
                  if (selectedEnqValue && typeof selectedEnqValue === 'object' && !Array.isArray(selectedEnqValue) && selectedEnqValue.id !== null) {
                      selectedEnqValue = selectedEnqValue.id;
                  }  
                  if (isDataSame(payloadValue, selectedEnqValue)) {
                    acc[fieldId] = payloadValue;
                  }
                  return acc;
                }, {});

                if (updatedPayload && Object.keys(updatedPayload)?.length && matchingEnquiry?.['magnumSuccessDD'] === 1) {
                  updatedPayload = { ...updatedPayload,  magnumSuccessDD: {
                    value: 0 || false,
                    dataType: FIELD_DATATYPE.MAGNUM
                  }
                 }
                }
            }
        }
      } else {
         updatedPayload = { ...payload };
      }

      const data  = await saveDataInEnquiry({ ...updatedPayload, ...params });

      // after successfully save, we will update the enquiry with the new changes.
      dispatch(clearOcrLog());

      if (!isEmpty(DataToBeCopiedToMemberAddress)) {
        copyDataToEveryMember(DataToBeCopiedToMemberAddress);
      }
      await handleNextAction(data);

    } catch (e) {
      console.error('error while submitting the data', e);
      let errorMessage = e.response?.data?.message || 'Error while submitting the form';
      setHasFormError(errorMessage);
    } finally {
      setIsLoading(false);
      updateEnquiryWithFormValue(formState);
    }
  }

  /**
   * @desc: This function creates unique payload for the ocrLog and posts it to the server.
   */
  async function createPayloadForOcrLog() {
    const formState = formRef.current.getFormState();
    let docLog = [];
    for (let i = 0; i < ocrLog.length; i++) {
      if (Array.isArray(ocrLog[i])) {
        ocrLog[i].map((item) => docLog.push(item));
      }
    }
    const groupedData = docLog.reduce((acc, current) => {
      const existing_Data = acc[current.fieldName];
      if (!existing_Data || existing_Data.timeStamp < current.timeStamp) {
        const { timeStamp, ...rest } = current;
        acc[current.fieldName] = {
          ...rest,
          isPaymentDone: bookingStatus ? 1 : 0,
          finalSubmitedText: getSubmittedText(formState[current.fieldName].value) || '',
          customerId: userId,
          enquiryId: enquiryId,
          countryProductId: countryProductId,
        };
      }
      return acc;
    }, {});

    let payload = {
      docAILogs: Object.values(groupedData),
    };
    try {
      await postOcrLogData(payload);
    } catch (e) {
      // console.error("error while posting the ocr log data", e)
    }
  }

  /**
   * This function hande the next movement of the form.
   * @param {object} data
   */
  async function handleNextAction(data) {
    if (data?.shouldFetchGetEnquiries) {
      let activeTab = findActiveTab();
      let enquiryId = activeTab.find(step => step.isCurrent)?.parentEnquiryId;
      await callEnquiry(enquiryId);

    } else {
      if (data?.next?.type === 'STEP') {
        await updateTab(data.next.config.params.enquiryId);
        await handleStepChange(data.next.config.params.enquiryId, data.next.config.params.stepId, { isStepChanged: false });
      } else if (data?.next?.type === 'REDIRECT') {
        await URLUtils.validateDeepLinkingRedirection(navigation, AppNav, data?.next?.config?.url);
      } else if (data?.next?.type === 'FALLBACK') {
        dispatch(addFallBackPlan(
          {
            fallbackName: 'step',
            fallbackData: data.fallback,
            isPopup: true,
          })
        );

      } else if (data?.next?.type === 'POPUP') {
        dispatch(addFallBackPlan(
          {
            fallbackName: 'enquiry',
            fallbackData: { ...data.next.config, type: 'POPUP', subType: data.next.subType },
            isPopup: true,
          })
        );
      }
    }
  }

  /**
   * @desc: This function will update the enquiry with the new changes.
   * @param {Object} formState
   */
  function updateEnquiryWithFormValue(formState) {
    dispatch(
      updateEnquiry(
        {
          enquiryId: findActiveTab().find(step => step.isCurrent).enquiryId,
          updates: getUpdatedEnquiry(formState),
        }
      )
    );
  }

  /**
   * @desc: This function will copy the data to every member.
   * @param {Object} DataToBeCopiedToMemberAddress
   */
  function copyDataToEveryMember(DataToBeCopiedToMemberAddress) {
    let updatedEnquiry = enquiryData.map(
      (enquiry) => {
        let updatedEnquiryItem = { ...enquiry };
        for (let [key, value] of Object.entries(DataToBeCopiedToMemberAddress)) {
          updatedEnquiryItem[key] = value;
        }
        return updatedEnquiryItem; // Return the modified enquiry object
      });
    dispatch(addEnquiryToStore(updatedEnquiry));
  }

  function getUpdatedEnquiry(formState) {
    let updatedEnquiry = {};
    for (const [fieldId, field] of Object.entries(formState)) {
      const { value: fieldValue } = field;
      updatedEnquiry[fieldId] = fieldValue;
    }
    return updatedEnquiry;
  }

  function setFormErrorBasedOnFields(formState) {
    let nomineeShareSum = 0;
    let isNominee = false;
    let PropertyRiskSum = 0;
    let isPropertyRisk = false;

    let constraint = formRef?.current?.getConstraints();

    for (const [fieldId, field] of Object.entries(formState)) {
      const { value: fieldValue } = field;

      if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_50) {
        if (['sumAssured', 'propertyContents', 'propertyEquipments'].includes(fieldId)) {
          PropertyRiskSum += parseInt(fieldValue, 10);
          isPropertyRisk = true;
        }
      }
      if (constraint?.[field.path]?.valid && fieldId.includes('nomineeShare')) {
        nomineeShareSum += parseInt(fieldValue, 10);
        isNominee = true;
      }
    }

    if (isNominee && nomineeShareSum !== 100) {
      return { error: true, errorText: "Sum of all beneficiary's share should be 100%" };
    }
    if (isPropertyRisk && PropertyRiskSum > 15000000) {
      return { error: true, errorText: 'Sum of all property risk should not exceed 15,000,000' };
    }

    return { error: false };
  }

  function createPayload(fieldId, field, status) {
    let payload = {};

    // Destructure field object
    const { dataTypeId, fieldType, value: fieldValue } = field;

    const activeTabEnquiryId = tabs?.find(item => item?.isActive)?.enquiryId;
    const matchingEnquiry = enquiryData?.find(item => item?.enquiryId === activeTabEnquiryId) || enquiry;

    let value = status ? fieldValue : matchingEnquiry[fieldId];

    // if issuanceTatDD is present in the enquiry,
    // then we will get the issuanceTatDD value from the enquiry.
    if ((fieldId === 'issuanceTatDD' && matchingEnquiry['issuanceTatDD'])) {
      return payload;
    }
    // Extract ids from value if it's an array
    const ids = isValueExists(value)
      ? Array.isArray(value)
        ? value.map(v => v.id)
        : typeof value === 'object'
          ? value?.id
          : value
      : null;

    if (!isValueExists(value)) {
      // Check if the default value exists and set it in payload
      if (field?.hasOwnProperty('defaultValue')) {
        if (field?.defaultValue == 'null' || field?.defaultValue == 'NULL') {
          payload = null;
        } else {
          payload = field?.defaultValue;
          if (dataTypeId && !fieldId.includes('DD')) {
            payload = convertToType(payload, dataTypeId);
          }
        }

        if (fieldId.includes('DD')) {
          payload = {
            value: payload,
            dataType: dataTypeId,
          };
        }
      }
      return payload;
    }

    // Check if the value exists
    // let constraint = formRef?.current?.getConstraints();
    if (!isValueExists(value)) { return; }
    // Set value in payload based on a fieldId, fieldType, and dataTypeId
    if (fieldId.includes('DD')) {
      payload = { value: defaultTo(ids, value), dataType: dataTypeId };
    } else if (
      [
        'dropdown',
        'radio',
        'checkboxRight',
        'checkboxList',
        'multiSelectDropdown',
      ].includes(fieldType)
    ) {
      payload = ids;
    } else {
      payload = dataTypeId === +FIELD_DATATYPE.NUMBER ? parseInt(value) : value;
    }

    return payload;
  }

  async function saveTouchedFields(enquiryId) {

    const formState = formRef.current.getFormState();
    const TouchedFieldObject = formRef.current.getTouched();
    const touchedFields = Object.keys(TouchedFieldObject);

    // creating an object to copy the data to the member address.
    let DataToBeCopiedToMemberAddress = {};
    let isCopyMemberAddressDD = formState?.['copyMemberAddressDD']?.value;

    if (isCopyMemberAddressDD) {
      Object.entries(formState).forEach(
        ([fieldId, field]) => {
          if (COPY_ADDRESS.includes(fieldId)) {
            DataToBeCopiedToMemberAddress[fieldId] = field.value;
          }
        });
    }
    const payload = Object.entries(formState)
      .reduce((acc, [fieldId, field]) => {
        if (touchedFields.includes(fieldId) || field?.defaultValue) {
          const fieldPayload = createPayload(fieldId, field, true);
          //add payloadFields data
          if (typeof field?.value === 'object' && field?.value?.payloadFields) {
            for (let key in field?.value?.payloadFields) {
              if (field?.value?.payloadFields?.hasOwnProperty(key)) {
                acc[key] = field?.value?.payloadFields?.[key];
              }
            }
          }
          if (isValueExists(fieldPayload) || field?.hasOwnProperty('defaultValue')) {
            acc[fieldId] = fieldPayload;
          }
        }
        return acc;
      },
        {}
      );

    if (isEmpty(payload)) { return; }

    try {
      setIsLoading(true);
      await saveDataInEnquiry({ ...payload, enquiryId });
      updateEnquiryWithFormValue(formState);

      if (!isEmpty(DataToBeCopiedToMemberAddress)) {
        copyDataToEveryMember(DataToBeCopiedToMemberAddress);
      }

    } catch (e) {
      setHasFormError('Error while saving the data');
      console.error('error while saving the touched fields', e);
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * @desc: This function will update the step with the form error.
   * this will run on the activeStep not on clicked stepId
   * @param enquiryId
   * @param formError
   */
  function updateStep(enquiryId, formError) {
    const activeTab = findActiveTab();
    const activeStepId = activeTab.find(step => step.isCurrent).stepId;
    setSteps(
      prevData => {
        const newData = { ...prevData };

        for (const stepDataKey of Object.keys(newData)) {
          const stepData = newData[stepDataKey];

          const foundIndex = stepData.findIndex(
            item => item.enquiryId === enquiryId && item.stepId === activeStepId
          );

          let currentIndex = foundIndex !== -1 ? foundIndex : 0;

          newData[stepDataKey] = stepData.map((item, index) => {
            if (currentIndex === index) {
              return {
                ...item,
                isEditable: true,
                // isCurrent: true,
                error: !!formError,
              };
            } else {
              return { ...item, isCurrent: false };
            }
          }
          );
        }
        return newData;
      }
    );
  }

  function updatedTabWithEError(id, enquiryId, error = false) {
    // If only one tab is present, return early
    if (tabs.length === 1) { return; }

    //validate form enquiryId tab and id tab
    const startIndex = tabs?.findIndex(tab => tab.enquiryId === id);

    // Map over the tabs to update their isActive, isEditable, error, and isCurrent state
    const updatedTabs = tabs.map((tab, index) => {
      return {
        ...tab,
        isActive: tab.enquiryId === id,
        isTouched: tab.enquiryId === id ? true : tab.isTouched,
        isEditable: tab.enquiryId === enquiryId ? true : tab.isEditable,
        error: tab.enquiryId === enquiryId ? error : tab.error,
        isDisable: tab.enquiryId === id ? false : (index > startIndex + 1) ? true : false,
      };
    });

    setTabs(updatedTabs);
  }

  /**
   * @desc: This function will handle the tab change, and then it will render the screen.
   * if multiple tabs are present, then we will get the first step of the tab.
   * Before moving to the next step, we will validate the form.
   * if the form has an error, then we will show the error message.
   * if the user made some changes in form, we will update the form with the new changes.
   * @param {number} id - enquiryId
   * @param {number} stepId
   * @param options
   */
  async function handleStepChange(id, stepId = null, options = {}) {
    //if the user is on the same tab or at the same step, then screen renderApi will not be called.

    // isStepChanged: if the user is on the same step, then we will not update the step or tab
    // also touched fields will not be saved if isStepChanges false reason on proceeding we are already saving.
    const { runValidation = false, isStepChanged = true } = options;
    const activeTab = findActiveTab();

    if (stepId && id && isStepChanged) {
      const activeStepId = activeTab.filter(item => item.isCurrent);
      if (activeStepId[0].enquiryId === id && activeStepId[0].stepId === stepId) {
        return;
      }
    }

    // used when runValidation is false, and we are moving back in the tab or step.
    let errorFound = false;

    // run validation on the form of currentTab if error found then return
    if (runValidation) {

      if (isEmpty(formRef.current)) { return; }

      const { hasError, firstErrorPath } = formRef.current.validateAllField();
      //setting an error key to the respective tab and stepId
      if (hasError) {
        if (firstErrorPath) { scrollToTheErrorElement(firstErrorPath); }

        updateTab(activeTab[0].enquiryId, hasError);
        updateStep(activeTab[0].enquiryId, hasError);
        return;
      } else {

        // updatedTabWithEError(id, activeTab[0].enquiryId, false)
        // updateStep(activeTab[0].enquiryId, false)
      }
    } else {
      let FieldErrors = formRef?.current?.getErrors();
      if (FieldErrors) {
        /// case: when we are moving back in tab or step,
        // and we have error in the form, then we are not moving prev or next.
        for (let error of Object.values(FieldErrors)) {
          if (error != null) {
            updateTab(activeTab[0].enquiryId, true);
            updateStep(activeTab[0].enquiryId, true);
            errorFound = true;
            return;
          }
        }
      }

    }

    if (!errorFound) {
      if (!bookingStatus && PRODUCT_ID_WITH_DIGITAL_SIGN.includes(countryProductId)) {
        const formState = formRef.current.getFormState();
        let isFormDataChanged = checkForFieldChanges(formState);
        if (isFormDataChanged.length) {
          handleMafConfirmation(true);
          return;
        }
      }
    }

    //save the touched fields before moving to the next step
    // if the user made some changes in the form.
    const touchedFieldObject = formRef?.current?.getTouched();
    !isEmpty(touchedFieldObject) && isStepChanged && await saveTouchedFields(activeTab[0].enquiryId);

    setSteps(prevData => {
      const newData = { ...prevData };

      for (const stepDataKey of Object.keys(newData)) {
        const stepData = newData[stepDataKey];

        newData[stepDataKey] = stepData.map(item => {
          if (item.enquiryId === id && item.stepId === stepId) {
            return {
              ...item,
              isEditable: true,
              isCurrent: true,
              error: false,
            };
          }

          if (item.enquiryId === activeStep.enquiryId && item.stepId === activeStep.stepId) {
            return {
              ...item,
              isEditable: true,
              isCurrent: false,
            };
          }

          return { ...item, isCurrent: false };
        });
      }

      return newData;
    });

    //update the tab with the change of the steps.
    updatedTabWithEError(id, activeTab[0].enquiryId, false);

    if (hasFormError) {
      setHasFormError('');
    }

  }

  /**
   * @desc: This function will update the tab with the change of the steps.
   * @param {String} enquiryId
   * @param error
   */
  async function updateTab(enquiryId, error = false) {
    //update the tab with the change of the steps.
    // only if multiple tabs are present. otherwise return (health, travel case).
    if (tabs.length === 1) { return; }

    const updatedTabs = tabs.map(tab => ({
      ...tab,
      isActive: tab.enquiryId === enquiryId,
    }));

    const finalTab = updatedTabs
      .map((tab, index) => (
        tab.isActive ? {
          ...tab,
          isEditable: true,
          error: error,
        } : {
          ...tab,
        }
      ));
    setTabs(finalTab);
  }

  const activeTabSteps = !(tabs.length === 0 || Object.keys(steps).length === 0) && findActiveTab();

  let activeStep = activeTabSteps ? activeTabSteps?.find(step => step.isCurrent) : null;

  const openMagnumGoUI =
    countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
      ? magnumGo?.ott
      && activeStep?.subType === 'HAYAH_MAGNUM'
      : magnumGo?.ott;

  let isMagnumThrowingError = magnumGo && !magnumGo.ott;

  let message = null;
  if (isMagnumThrowingError || isErrorInForm) {
    if (isMagnumThrowingError) {
      message = MAGNUM_ERROR_MSG;
    } else if (isErrorInForm) {
      message = FORM_ERROR_MSG;
    }
  }

  if (isLoading) { return <View style={styles.loadingContainer}><Loader countryProductId={countryProductId} /></View>; }
  if (isScreenLoading) { return <View><FormSkeleton /></View>; }
  if (isMagnumThrowingError || isErrorInForm) {
    return <View style={styles.errorContainer}>
      <NoDataFound
        message={message}
        onReload={onReload}
      />
      <SubmitBtn
        handleProceed={handleProceedBtn}
        BtnText={form.nextButton?.label}
        formError={hasFormError}
        isBooked={bookingStatus}
        countryProductId={countryProductId}
        isMagnum={!!openMagnumGoUI}
      />
    </View>;
  }

  if (!form.sections?.length) { return null; }
  const { width } = Dimensions.get('window');

  return (
    <View style={styles.container}>
      {
        !openMagnumGoUI && !isLeadPosp(enquiry)
        && <Header />
      }
      <View>
        <ScrollView ref={scrollViewRef} style={[styles.scrollContainer]}>
          <View style={styles.note}>
            {countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && <UploadAlert />}
          </View>

          {
            bookingStatus && !openMagnumGoUI
            && <PostProposalContent />
          }

          {!openMagnumGoUI && tabs.length > 1 && PRODUCT_WITH_MEMBER.includes(countryProductId) &&
            <Tabs tabs={tabs} handleStepChange={handleStepChange} />
          }

          {!openMagnumGoUI && activeTabSteps.length > 1 &&
            SINGLE_ENQURY_TAB_STEPS_PRODUCT.includes(countryProductId) &&
            <Steps stepData={activeTabSteps} handleStepChange={handleStepChange} />
          }


          {openMagnumGoUI ? (
            <MagnumGo
              handleNextAction={handleNextAction}
              url={magnumUrl}
              countryProductId={countryProductId}
              enquiryId={enquiryId}
            />
          ) : (
            <View style={styles.formContainer}>
              <Form
                json={form.sections}
                name={form?.name ?? ''}
                data={enquiryData.find(enq =>
                  enq.enquiryId === activeTabSteps.find(step => step.isCurrent)?.enquiryId
                )}
                ref={formRef}
                limit={plans?.limits?.[0].id}
                isInternalIp={isInternalIp}
                updateEnquiry={updateEnquiryWithFormValue}
              />
            </View>
          )}

          {!openMagnumGoUI && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && !bookingStatus &&
            <View style={styles.noticeContainer}>
              <Notice message={PRE_PAYMENT_CAR_NOTES} />
            </View>
          }

          {!openMagnumGoUI && isMAfConfirmation && (
            <MafConfirmation
              closeModal={handleMafConfirmation}
              onProceed={onProceed}
              countryProductId={countryProductId}
            />
          )}

          {!openMagnumGoUI && eligiblePopup && (
            <EligiblePopup
              closeModal={setEligiblePopup}
              productID={countryProductId}
              onClose={() => {
                scrollingStatus(false);
                setEligiblePopup(false);
              }}
            />
          )}
          {!openMagnumGoUI && <View style={styles.spacer} />}
        </ScrollView>
      </View>
      <View style={[styles.footer, { width: width }]}>
        {
          !openMagnumGoUI && <SubmitBtn
            handleProceed={handleProceedBtn}
            BtnText={form.nextButton?.label}
            formError={hasFormError}
            isBooked={bookingStatus}
            countryProductId={countryProductId}
            showEmailBtn={showEmailBtn}
            emailBtnHandler={handleSendEmail}
            isMagnum={!!openMagnumGoUI}
          />
        }
      </View>
    </View>
  );
}

export default memo(FormContainer);
