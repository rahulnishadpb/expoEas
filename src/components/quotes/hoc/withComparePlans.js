// withComparePlans.js
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setComparePlans, setShowComparePopup } from '../actions/QuoteActions';
import { COMPARE_PLANS_LIMIT_CONFIG } from '../../../utilities/QuoteUtils';

const withComparePlans = (WrappedComponent) => {
    const HOC = (props) => {
        const { quote } = props;

        const { countryProductId, enquiryId, showComparePopup, comparePlans } = useSelector(state => state.quotesReducer);
        const dispatch = useDispatch();
        
        useEffect(() => {
            let isMounted = true;

            return () => {
                isMounted = false;
            };
        }, []);

        let checked = null;
        if (comparePlans?.length) {
            checked = comparePlans?.find((plan) => plan?.planId == quote?.planId);
        }

        const addToCompare = (quote) => {
            addRemoveComaprePlans(quote);
            if (countryProductId && enquiryId) {

                // customDataLayerMethod({
                //     event: "tabClick",
                //     tabName: 'addToCompare',
                //     productId: countryProductId,
                //     enquiryId: enquiryId,
                // });
            }
        };

        const setComparePlansData = (data, isOpenPopup) => {
            dispatch(setComparePlans(data, isOpenPopup))
        }

        const addRemoveComaprePlans = (quote, isRemove = false) => {
            let maximumPlansToBeCompared = COMPARE_PLANS_LIMIT_CONFIG.get(countryProductId);
            let plans = [...comparePlans];

            if (isRemove) {
                const planIndex = plans.findIndex((plan) => plan.planId === quote.planId);
                if (planIndex > -1) {
                    plans.splice(planIndex, 1);
                    isRemove = true;
                }
            } else {
                const planIndex = plans.findIndex((plan) => plan.planId === quote.planId);
                if (planIndex > -1) {
                    plans.splice(planIndex, 1);
                    isRemove = true;
                } else {
                    plans.push(quote);
                }
            }

            if (!quote || (!isRemove && comparePlans?.length == maximumPlansToBeCompared)) {
                return;
            }

            let isOpenPopup = false;
            if (!isRemove) {
                if (showComparePopup) {
                    dispatch(setShowComparePopup(false))
                    isOpenPopup = true;
                } else {
                    isOpenPopup = true;
                }
            }

            setComparePlansData({
                data: [...plans],
                isOpenPopup: isOpenPopup,
            });
        };

        return (
            <>
                <WrappedComponent
                    {...props}
                    handleCompare={addToCompare}
                    addRemoveComaprePlans={addRemoveComaprePlans}
                    setComparePlans={setComparePlansData}
                    checked={checked}
                />
            </>
        );
    };

    return HOC;
};

export default withComparePlans;
