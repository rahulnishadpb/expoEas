import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { isWhatsappEnabled } from '../../../helper/commom.helper';
import { addFallBackPlan, setWarningToField } from '../../../store/reducers/enquiry.reducer';
import RedirectFallBack from './RedirectFallBack';
import PopupFallback from './PopupFallBack';
import WhatsappModal from './whatsappModal/WhatsappModal';
import { View } from 'react-native';

function ProposalModal({ getPlanApi }) {
  const { fallback = null, enquiryData = [] } = useSelector(state => state.enquiry) || {};
  const dispatch = useDispatch()

  const enquiry = enquiryData?.[0] ?? {};

  const showComponent = {
    'redirectTypePopup': fallback?.type === 'REDIRECT' || fallback?.fallbackData?.type === 'REDIRECT',
    'whatsappPopup': !!isWhatsappEnabled(enquiry),
    'fallbackTypePopup': fallback?.type === 'POPUP' || fallback?.fallbackData?.type === 'POPUP',
  };

  const hasPopup = Object.values(showComponent).some(Boolean);
  const fallbackData = fallback;

  if (!hasPopup) return null;
  return (
    <View>
      {
        showComponent.redirectTypePopup &&
        <RedirectFallBack
          data={fallbackData}
        />
      }
      {
        showComponent.whatsappPopup &&
        <WhatsappModal
          enquiryDatum={enquiryData}
        />
      }
      {
        showComponent.fallbackTypePopup &&
        <PopupFallback
          fallbackData={fallbackData}
          getPlanApi={getPlanApi}
          onClose={(data, fieldId) => {
            dispatch(addFallBackPlan(data));
            if (fieldId) {
              dispatch(setWarningToField({
                fieldId,
              }))
            }
          }}
        />
      }
    </View>
  )
}

export default ProposalModal;
