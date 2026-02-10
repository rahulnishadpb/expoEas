import React from 'react';
import PlanDetailList from './PlanDetailList';
import PlanDetailsModal from './PlanDetailsModal';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants';
import withPlanDetails from '../hoc/WithPlanDetails';
import withQuotesInitPage from '../withQuotesInitPage';
import { useSelector } from 'react-redux';
import { findEnquiry } from '../../../utilities/QuoteUtils';
import { useSelectionContext } from '../selectionButton/PlanSelectionProvider';

const QuotePlanDetail = (props) => {
    const { enquiries, countryProductId, enquiryId, refUrl } = useSelector(state => state.quotesReducer);
    const enquiry = findEnquiry(enquiries, enquiryId);

    const { handleDetailsButtonClick } = props;
    const { proceedHandler } = useSelectionContext();

    const detailsState = props?.route?.params?.detailsState;
    const tabIndex = props?.route?.params?.tabIndex;
    const quote = props?.route?.params?.quote;
    const updatedPlanId = props?.route?.params?.updatedPlanId;
    const updatedMaturity = props?.route?.params?.updatedMaturity;
    const updatedYearWiseData = props?.route?.params?.updatedYearWiseData;
    const updateMaturityValueHandler = props?.route?.params?.updateMaturityValueHandler;
    if (!enquiryId || !countryProductId || !refUrl) {
        return null;
    }

    console.log('detailsState', detailsState, countryProductId, refUrl);
    if (detailsState?.quoteDetails && (quote?.tabs || quote?.tabsUrl)) {
        if (countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_2) {
            return <PlanDetailList
                enquiry={enquiry}
                showHideDetails={handleDetailsButtonClick}
                quote={quote}
                tabIndex={tabIndex}
                referral={quote?.referral}
                isExternalIp={false}
                clickHandler={proceedHandler}
                maturityValue={
                    detailsState?.quoteDetails.planId === updatedPlanId
                        ? updatedMaturity || detailsState?.quoteDetails.maturityValue
                        : detailsState?.quoteDetails.maturityValue
                }
                updatedYearWiseData={detailsState?.quoteDetails.planId === updatedPlanId ? updatedYearWiseData : null}
                updateMaturityValueHandler={updateMaturityValueHandler}
            />
        } else {
            return <PlanDetailsModal
                quote={quote}
                showHideDetails={handleDetailsButtonClick}
                clickHandler={proceedHandler}
            />
        }
    }
    return null;
};

export default withQuotesInitPage(withPlanDetails(QuotePlanDetail));