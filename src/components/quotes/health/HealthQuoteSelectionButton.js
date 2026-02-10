import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage';
import FormatUtils from '../../../utilities/FormatUtils.js';
import PlanSelectionProvider from '../selectionButton/PlanSelectionProvider';
import SelectionButton from '../selectionButton/SelectionButton';
import HtmlOrTextRenderer from '../htmlText/HtmlOrTextRenderer';
import Icons from '../../../utilities/IconsV2.js';
import { COUNTRY_PRODUCT_IDS } from '../../../utilities/Constants.js';

const HealthQuoteSelectionButton = ({ quote }) => {
    const { ipData, countryProductId } = useSelector((state) => state.quotesReducer)
    const { enquiry } = useQuotesAndEnquiriesContext();
    const [showTooltip, setShowTooltip] = useState(false);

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

    let buttonText =
        discountedPremium && discountedPremium.value !== 0 ? `${discountedPremium.unit} ${FormatUtils.formatNumber(price)} ${paymentFrequency.unit}` : 'Apply';
    let buttonClass = 'btn-aed-year';
    let showToolTip = false;
    console.log('buttonText', buttonText);

    const showQuoteOnRequest = countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 && planId === 886 && providerId === 54 && referral?.isReferral === 1 ? true : false;

    if (referral?.isReferral || showPriceOnRequest || showQuoteOnRequest) {
        buttonText = isBorEligible && isBorPlan ? isBorRequired ? 'Authorize PB as Broker' : 'Authorization form received' : showQuoteOnRequest ? 'Quote on Request' : 'Price on Request';
        buttonClass = showPriceOnRequest || showQuoteOnRequest ? 'button--on-request' : 'btn--border-2';
        showToolTip = isInternalIp && referalMessage;
    }

    return (
        <PlanSelectionProvider quote={quote}>
            <View style={styles.requestText}>
                <SelectionButton text={buttonText} className={buttonClass} />
                {showToolTip && (
                    <View style={styles.referCaseTool}>
                        <TouchableOpacity 
                            style={styles.tooltipWrap}
                            onPress={() => setShowTooltip(!showTooltip)}
                        >
                            <Image source={Icons.IC_INFORMATION} />
                        </TouchableOpacity>
                        
                        <Modal
                            visible={showTooltip}
                            transparent={true}
                            animationType="fade"
                            onRequestClose={() => setShowTooltip(false)}
                        >
                            <TouchableOpacity 
                                style={styles.modalOverlay}
                                activeOpacity={1}
                                onPress={() => setShowTooltip(false)}
                            >
                                <View style={styles.tooltipContent}>
                                    <HtmlOrTextRenderer content={referalMessage} />
                                </View>
                            </TouchableOpacity>
                        </Modal>
                    </View>
                )}
            </View>
        </PlanSelectionProvider>
    )
}

const styles = StyleSheet.create({
    requestText: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    referCaseTool: {
        marginLeft: 8,
    },
    tooltipWrap: {
        padding: 4,
    },
    iconNormal: {
        // Add any icon-specific styles here
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    tooltipContent: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        maxWidth: '90%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
});

export default HealthQuoteSelectionButton;
