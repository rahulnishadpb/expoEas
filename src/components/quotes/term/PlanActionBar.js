import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './PlanActionBarStyle';
import withPlanDetails from '../hoc/WithPlanDetails';
import withComparePlans from '../hoc/withComparePlans';
import { useSelectionContext } from '../selectionButton/PlanSelectionProvider';
import FormatUtils from '../../../utilities/FormatUtils';

const PlanActionBar = ({ quote, handleDetailsButtonClick, handleCompare, checked }) => {
    const { proceedHandler } = useSelectionContext();

    // Calculate price similar to QuoteButton
    let price = 0;
    if (quote?.discountedPremium && quote.discountedPremium.id !== 0) {
        price = quote.discountedPremium.id + (quote.tax ? quote.tax.id : 0);
    }

    // Get currency and frequency from quote
    const currency = quote?.discountedPremium?.unit || 'AED';
    const frequency = quote?.paymentFrequency?.unit || 'Yearly';

    // Format the price display
    const priceText = price > 0 ? `${currency} ${FormatUtils.formatNumber(price)} ${frequency}` : 'Apply';

    const handlePlanDetailsPress = () => {
        console.log('PlanActionBar: Plan details button pressed');
        if (handleDetailsButtonClick) {
            handleDetailsButtonClick(quote, 'PLAN_DETAILS');
        }
    };

    const handleCompareToggle = () => {
        console.log('PlanActionBar: Compare toggle pressed');
        if (handleCompare) {
            handleCompare(quote);
        }
    };

    const handlePricePress = () => {
        console.log('PlanActionBar: Price pressed - proceeding with plan selection');
        // Use the same proceedHandler as the main QuoteButton
        if (proceedHandler) {
            proceedHandler();
        }
    };

    return (
        <View style={styles.actionBarContainer}>
            {/* Plan Details Button */}
            <TouchableOpacity
                style={styles.planDetailsButton}
                onPress={handlePlanDetailsPress}
                activeOpacity={0.7}
            >
                <Text style={styles.planDetailsText}>Plan Details</Text>
                <Text style={styles.chevronIcon}>›</Text>
            </TouchableOpacity>

            {/* Add to Compare Section */}
            <TouchableOpacity
                style={styles.compareSection}
                onPress={handleCompareToggle}
                activeOpacity={0.7}
            >
                <View style={[
                    styles.checkboxCircle,
                    checked && styles.checkboxCircleSelected,
                ]}>
                    {checked && <View style={styles.checkboxInner} />}
                </View>
                <Text style={styles.compareText} numberOfLines={1}>
                    Add to Compare
                </Text>
            </TouchableOpacity>

            {/* Price Display */}
            <TouchableOpacity
                style={styles.priceContainer}
                onPress={handlePricePress}
                activeOpacity={0.8}
            >
                <Text style={styles.priceText}>
                    {priceText}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

// Wrap with HOCs to get the required functionality
const PlanActionBarWithHOCs = withPlanDetails(withComparePlans(PlanActionBar));

export default PlanActionBarWithHOCs;
