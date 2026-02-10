// withPlanDetails.js
import React, { useState, useCallback, useEffect } from 'react';
import { connect, useSelector } from 'react-redux';
import { showHideDetails } from '../actions/QuoteActions';
import { FUND_DETAILS } from '../../../utilities/Constants';
import { findEnquiry, calculateStrategy } from '../../../utilities/QuoteUtils';
// import { useSelectionContext } from '../selectionButton/PlanSelectionProvider';
// import PlanDetailList from '../planDetail/PlanDetailList';
// import PlanDetailsModal from '../planDetail/PlanDetailsModal';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import { useNavigation } from '@react-navigation/native';

const withPlanDetails = (WrappedComponent) => {
    const HOC = (props) => {
        const { quote } = props;
        const { enquiries, countryProductId, enquiryId, refUrl } = useSelector(state => state.quotesReducer);
        const enquiry = findEnquiry(enquiries, enquiryId);

        const navigator = useNavigation();

        const [detailsState, setDetailsState] = useState({
            showDetailsTab: false,
            quoteDetails: null,
            tabKey: null,
        });

        const [updatedValues, setUpdatedValues] = useState({
            updatedMaturity: null,
            updatedPlanId: null,
            updatedYearWiseData: null,
        });

        const [strategy, setStrategy] = useState(() => {
            return calculateStrategy(quote?.allocationStrategy, updatedValues.updatedYearWiseData);
        });

        useEffect(() => {
            setStrategy(calculateStrategy(quote?.allocationStrategy, updatedValues.updatedYearWiseData));
        }, [updatedValues.updatedYearWiseData]);

        const updateMaturityValueHandler = useCallback((maturity, planId, updatedYearWiseData) => {
            setUpdatedValues((prevState) => ({
                ...prevState,
                updatedMaturity: maturity,
                updatedPlanId: planId,
                updatedYearWiseData: updatedYearWiseData,
            }));
        }, [setUpdatedValues]);

        const { updatedMaturity, updatedPlanId, updatedYearWiseData } = updatedValues;

        const handleDetailsButtonClick = useCallback((planData, key) => {
            const updatedDetailsState = {
                ...detailsState,
                quoteDetails: planData,
                showDetailsTab: !detailsState.showDetailsTab,
                tabKey: key,
            }
            setDetailsState({...updatedDetailsState});
            navigator.navigate(RouteKeys.PLAN_DETAILS, {
                planId: quote?.planId,
                tabIndex: getTabIndex(key),
                detailsState: updatedDetailsState,
                quote: quote,
                updatedPlanId: updatedPlanId,
                updatedMaturity: updatedMaturity,
                updatedYearWiseData: updatedYearWiseData,
                updateMaturityValueHandler: updateMaturityValueHandler,
                enquiryId: enquiryId,
                countryProductId: countryProductId,
                refUrl: refUrl,
                skipInit: true,
            });
        }, []);

        const getTabIndex = useCallback((key) => {
            let index = 0;
            const isWatania = quote?.providerId === 4 || quote?.providerId === 54;

            if (!!quote?.tabs && Array.isArray(quote.tabs) && quote.tabs.length) {
                console.log(quote.tabs, 'planTabIndex111')
                let planTabIndex = quote.tabs.findIndex((tab) => tab.name === key);
                if (planTabIndex > 0) {
                    index = planTabIndex;
                }
                return index;
            }

            if (detailsState?.tabKey === FUND_DETAILS) index = 1;
            return index;
        }, [quote, detailsState?.tabKey, countryProductId, enquiry?.enquiryId]);

        return (
            <>
                <WrappedComponent
                    {...props}
                    strategy={strategy}
                    handleDetailsButtonClick={handleDetailsButtonClick}
                />
            </>
        );
    };

    return connect(null, null)(HOC);
};

export default withPlanDetails;
