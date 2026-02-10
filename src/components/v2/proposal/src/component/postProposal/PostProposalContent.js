import React, { useMemo } from 'react';
import { View, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

import ThankYouCard from './ThankYouCard/ThankYouCard';
import ThankYouSkl from '../skeleton/thankYou/ThankYouSkl';
import PlanSkeleton from '../skeleton/planCard/PlanSkeleton';
import PlanDetails from './PlanDetails/PlanDetails';
import HealthNextStep from './nextStep/healthNextStep/HealthNextStep';
import NextStep from './nextStep/nextStep/NextStep';
import { COUNTRY_PRODUCT_IDS } from '../../lib/constant';

const PostProposalContent = () => {
  const {
    plans,
    isPlanLoading,
    enquiryData = [],
    isLoading: isEnquiryLoading,
    countryProductID,
    sourceId
  } = useSelector(state => state.enquiry);
  const styles = useMemo(() => createStyles(), []);

  const enquiry = enquiryData?.length ? enquiryData[0] : {};

  return (
    <View style={styles.container}>
      {isEnquiryLoading ? <ThankYouSkl /> : <ThankYouCard />}
      {isPlanLoading ? (
        <PlanSkeleton />
      ) : (
        !!plans && (
          <PlanDetails
            planData={plans}
            enquiry={enquiry}
            isEnquiryLoading={isEnquiryLoading}
          />
        )
      )}
      {!isPlanLoading && !isEnquiryLoading && (
        countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 ? (
          <HealthNextStep
            features={plans?.features || []}
            sourceId={sourceId?.id}
          />
        ) : [1, 5, COUNTRY_PRODUCT_IDS.PRODUCT_ID_50].includes(countryProductID) && (
          <NextStep
            enquiry={enquiry}
            tat={plans?.tat || '24 working hours'}
          />
        )
      )}
    </View>
  );
};

export default PostProposalContent;
