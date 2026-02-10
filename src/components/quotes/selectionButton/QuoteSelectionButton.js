import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage.js';
import FormatUtils from '../../../utilities/FormatUtils.js';
import PlanSelectionProvider from './PlanSelectionProvider.js';
import SelectionButton from './SelectionButton.js';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants.js';
import Icons from '../../../utilities/IconsV2.js';
import CustomTooltip from '../../../common/tooltip/CustomTooltip.js';

const QuoteSelectionButton = ({ quote }) => {
    const { ipData, countryProductId } = useSelector((state) => state.quotesReducer);
    const { enquiry } = useQuotesAndEnquiriesContext();

    const { isInternalIp } = ipData || {};
    const { isBorRequired } = enquiry || {};
    const {
        tax,
        discountedPremium,
        paymentFrequency,
        referral,
        showPriceOnRequest,
        planId,
        providerId,
        referalMessage,
        isBorEligible,
        isBorPlan,
    } = quote || {};

    const price = (discountedPremium?.id || 0) + (tax?.id || 0);

    // Format price to 2 decimal places
    const formatPriceWithDecimals = (num) => {
        const numWithDecimals = parseFloat(num).toFixed(2);
        // Split into integer and decimal parts
        const parts = numWithDecimals.split('.');
        const integerPart = FormatUtils.formatNumber(parts[0]);
        return `${integerPart}.${parts[1]}`;
    };

    let buttonText =
        discountedPremium && discountedPremium.value !== 0 ? `${discountedPremium.unit} ${formatPriceWithDecimals(price)} ${paymentFrequency.unit}` : 'Apply';
    let buttonClass = 'btn-aed-year';
    let showToolTip = false;
    // console.log('buttonText', buttonText, 'isBorRequired', isBorRequired);

    const showQuoteOnRequest = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && planId === 886 && providerId === 54 && referral?.isReferral === 1 ? true : false;
    const isHealthQuote = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3;

    if (referral?.isReferral || showPriceOnRequest || showQuoteOnRequest) {
        buttonText = isBorEligible && isBorPlan ? isBorRequired ? 'Authorize PB as Broker' : 'Authorization form received' : showQuoteOnRequest ? 'Quote on Request' : 'Price on Request';
        // Use health-specific class for health quotes
        buttonClass = showPriceOnRequest || showQuoteOnRequest
            ? (isHealthQuote ? 'button--on-request-health' : 'button--on-request')
            : 'btn--border-2';
        // For health quotes, always show info icon for "Price on Request" or "Quote on Request" buttons
        // For other quotes, show tooltip only if internal IP and has referral message
        showToolTip = isHealthQuote ? (showPriceOnRequest || showQuoteOnRequest) : (isInternalIp && referalMessage);
    }

    return (
        <PlanSelectionProvider quote={quote}>
            <View style={styles.requestText}>
                <SelectionButton text={buttonText} className={buttonClass} />
                {showToolTip && referalMessage && (
                    <View style={styles.referCaseTool}>
                        <CustomTooltip text={referalMessage.replace(/<[^>]*>/g, '')} width={250}>
                            <Image
                                source={Icons.IC_INFORMATION}
                                style={styles.infoIcon}
                                resizeMode="contain"
                            />
                        </CustomTooltip>
                    </View>
                )}
            </View>
        </PlanSelectionProvider>
    );
};

const styles = StyleSheet.create({
    requestText: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 0,
    },
    referCaseTool: {
        marginLeft: 8,
    },
    infoIcon: {
        height: 14,
        width: 14,
    },
});

export default QuoteSelectionButton;
