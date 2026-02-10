import React from 'react';
import { TouchableOpacity, Text, View, Modal } from 'react-native';
import { useSelectionContext } from './PlanSelectionProvider';
import styles from './SelectionButtonStyle';
import PopupContainer_v2 from '../popups/landingPopupV2/PopupContainer_v2';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage';
import InvestmentDetailsPopup from './investmentDetailPopup';
import PaymentFrequencyPopup from '../paymentFreq/PaymentFrequencyPopup';
import Loader from '../../../common/v2/loader/Loader.js';
import BorDetail from '../car/bor/BorDetail.js';

const SelectionButton = ({ text, className, isNotClickable = false, usePriceButtonStyle = false }) => {
    const {
        proceedHandler,
        showInvestmentPopup,
        quote,
        setShowInvestmentPopup,
        countryProductId,
        showExitPopup,
        toggleExitPopup,
        isLoading,
        showPaymentFrequencyPopup,
        setShowPaymentFrequencyPopup,
        handleFrequencySelect,
        showBorPopup,
        toggleShowBorPopup,
        callUserSelectionApi,
    } = useSelectionContext();

    const { enquiry, getQuotesData } = useQuotesAndEnquiriesContext();
    const { previousInsurer1 } = enquiry || {};


    return (
        <View style={styles.container}>
            {/* Full Screen Loader */}
            <Modal
                visible={isLoading}
                transparent={true}
                animationType="fade"
            >
                <View style={styles.loaderOverlay}>
                    <Loader />
                </View>
            </Modal>
            <TouchableOpacity
                style={[
                    styles.button,
                    usePriceButtonStyle || className === 'btn-aed-year' ? styles.priceButton : (styles[className] || {}),
                    isNotClickable && styles.disabled,
                ]}
                onPress={isNotClickable ? null : proceedHandler}
                activeOpacity={isNotClickable ? 1 : 0.8}
                disabled={isNotClickable}
            >
                <Text
                    style={[
                        usePriceButtonStyle || className === 'btn-aed-year'
                            ? styles.priceButtonText
                            : (styles[className + 'Text'] || styles.buttonText),
                        isNotClickable && styles.disabledText,
                    ]}
                    numberOfLines={usePriceButtonStyle || className === 'btn-aed-year' ? 1 : undefined}
                    ellipsizeMode={usePriceButtonStyle || className === 'btn-aed-year' ? 'tail' : undefined}
                >
                    {text}
                </Text>
            </TouchableOpacity>
            {/* Investment Details Popup */}
            {showInvestmentPopup && (
                <Modal
                    visible={showInvestmentPopup}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setShowInvestmentPopup(false)}
                >
                    <InvestmentDetailsPopup
                        quote={quote}
                        setShowInvestmentPopup={setShowInvestmentPopup}
                        onPopupButtonClick={proceedHandler}
                        countryProductId={countryProductId}
                    />
                </Modal>
            )}

            {/* Exit Popup */}
            {showExitPopup && (
                <Modal
                    visible={!!showExitPopup}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={toggleExitPopup}
                >
                    <PopupContainer_v2
                        json={showExitPopup}
                        setQuestionPopupStatus={toggleExitPopup}
                    />
                </Modal>
            )}

            {/* BOR Popup */}
            {showBorPopup && (
                <Modal
                    visible={showBorPopup}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={toggleShowBorPopup}
                >

                    <BorDetail
                        handleBorPopup={() => toggleShowBorPopup()}
                        title={'Broker of Record Letter'}
                        PreviousInsurerName={previousInsurer1}
                        proceedToCheckout={() => callUserSelectionApi()}
                        quote={quote}
                        isMobile={true}
                        enquiries={enquiry}
                        getQuotes={getQuotesData}
                    />
                </Modal>
            )}

            {/* Payment Frequency Popup */}
            {showPaymentFrequencyPopup && (
                <Modal
                    visible={showPaymentFrequencyPopup}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setShowPaymentFrequencyPopup(false)}
                >
                    <PaymentFrequencyPopup
                        isVisible={showPaymentFrequencyPopup}
                        onClose={() => setShowPaymentFrequencyPopup(false)}
                        onFrequencySelect={handleFrequencySelect}
                        availableFrequencies={quote?.availablePaymentFrequencies || []}
                        quote={quote}
                    />
                </Modal>
            )}
        </View>
    );
};

export default SelectionButton;
