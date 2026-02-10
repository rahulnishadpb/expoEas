import { isEmpty } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import {
  findEnquiryByType,
  validateUrl
} from '../../lib/utils';
import { callEnquiryApi, fetchPlanApi } from '../../services/common.service';
import { callOneLead } from '../../services/device.service';
import {
  setJourneyData,
} from '../../store/reducers/device.reducer';
import {
  addCountryProductIdToStore,
  addEnquiryToStore,
  addFallBackPlan,
  addSourceIdToStore,
  failureGetEnquiry,
  failurePlan,
  getEnquiryId,
  loadingGetEnquiry,
  loadingPlan,
  successEnquiry,
  successPlan
} from '../../store/reducers/enquiry.reducer';
import NoDataFound from '../errorPage/NoData/NoDataFound';
import FormContainer from '../formContainer/FormContainer';
import ProposalModal from '../modals/proposalModal';
import { useRoute } from '@react-navigation/native';
import createStyles from './style';
import Loader from '../loader/Loader';
import StorageUtils from '../../../../../../utilities/StorageUtils';
import StorageKeys from '../../../../../../utilities/keys/StorageKeys';

function DashBoard() {
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const route = useRoute();
  const [newEnquiryLoaded, setNewEnquiryLoaded] = useState(false);

  const {
    fallback,
    isLoading: isEnquiryLoading,
    enquiryData = [],
    isErrorInEnquiry,
    isErrorInPlan
  } = useSelector(state => state.enquiry);

  const enquiry = enquiryData?.[0];

  const { sourceId } = enquiry ?? {};

  const [countryProductId, setCountryProductId] = useState(null);

  useEffect(() => {
    setNewEnquiryLoaded(false);
    validatingUrl();
  }, [route]);

  const extractPathFromURL = (url) => {
    StorageUtils.saveDataToStorage(StorageKeys.URL_PROPOSAL, url);
    const parts = url.split('/').filter(part => part !== '');
    const pathParts = parts.slice(2);
    const path = '/' + pathParts.join('/');
    StorageUtils.saveDataToStorage(StorageKeys.PATH_PROPOSAL, path);
    return path;
  };

  async function validatingUrl() {
    let {
      journeyEnquiryId,
      countryProductId,
      isValid
    } = validateUrl(extractPathFromURL(route?.params?.url));
    if (journeyEnquiryId.includes('?')) {
      journeyEnquiryId = journeyEnquiryId.split('?')[0];
    }

    if (isValid) {
      StorageUtils.saveDataToStorage(StorageKeys.COUNTRYPRODUCT_ID, countryProductId);
      setCountryProductId(countryProductId);
      dispatch(addCountryProductIdToStore(countryProductId))
      dispatch(setJourneyData({ journeyEnquiryId }));
      await initPage(journeyEnquiryId);
    }
  }

  async function getOneLead(enquiryId) {
    try {
      await callOneLead(enquiryId);
    } catch (e) {
      console.log("getting error while fetching one lead data", e)
    }
  }

  async function fetchEnquiryApi(enquiryId) {
    try {
      dispatch(loadingGetEnquiry());
      let data = await callEnquiryApi(enquiryId);
      setNewEnquiryLoaded(true);
      if (data) {
        if (data?.fallback) {
          dispatch(addFallBackPlan({ fallbackName: "enquiry", fallbackData: data.fallback, isPopup: true }));
        } else {
          const enquiryData = data.enquiries;
          dispatch(addEnquiryToStore(enquiryData));
          dispatch(getEnquiryId(enquiryData[0].enquiryId))

          if (enquiryData.length) {
            let _enquiryData = findEnquiryByType(enquiryData, countryProductId);
            if (_enquiryData) {
              StorageUtils.saveDataToStorage(StorageKeys.SOURCE_ID, _enquiryData?.sourceId.id)
              dispatch(successEnquiry());
              dispatch(addSourceIdToStore(_enquiryData.sourceId ?? null));
              return _enquiryData;
            }
          }
        }
      }
    } catch (e) {
      console.log("getting error while fetching enquiry data", e)
      if (e.response?.status !== 429) {
        dispatch(failureGetEnquiry());
      }
    }
  }

  async function getPlanApi(enquiry) {
    try {
      const { userSelections } = enquiry ?? [];
      if (!userSelections?.length) return;
      let url = userSelections[0].url;
      let payload = {
        "enquiryId": enquiry.enquiryId,
      }
      dispatch(loadingPlan())
      let response = await fetchPlanApi(url, payload);
      const data = response;
      if (data) {
        dispatch(successPlan(data));
        if (data?.fallback) {
          dispatch(addFallBackPlan({ fallbackName: "plan", fallbackData: data.fallback, isPopup: true }));
        }
        else {
          dispatch(addFallBackPlan(null));
        }
      }
    } catch (e) {
      dispatch(failurePlan());
      console.error("getting error while fetching plan data", e)
    }
  }

  async function initPage(enquiryId) {
    await getOneLead(enquiryId)
    await fetchInitialData(enquiryId);
  }

  async function fetchInitialData(enquiryId) {
    let _enqData = await fetchEnquiryApi(enquiryId);
    if (_enqData) await getPlanApi(_enqData);
  }

  if ((isEnquiryLoading))
    return <Loader countryProductId={countryProductId} />

  return (
    <>
      {!isErrorInEnquiry && <ProposalModal getPlanApi={getPlanApi} />}
      {
        isEmpty(fallback) && (!isErrorInEnquiry && !isErrorInPlan) && newEnquiryLoaded
        && (
            <FormContainer
              callEnquiry={fetchEnquiryApi}
              onReload={validatingUrl}
              url={route?.params?.url}
            />
        )
      }
      {
        (isErrorInEnquiry || isErrorInPlan) && <NoDataFound onReload={validatingUrl} />
      }
    </>
  )
}

export default DashBoard;
