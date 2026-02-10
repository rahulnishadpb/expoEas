import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import styles from './EffectiveSavingStyle';
import { userSelection } from '../../v2/quotesV2/api/quoteApiCall';

const EffectiveSaving = (props) => {
    const [isLoading, setIsLoading] = useState(false);
    const { enquiryId } = useSelector(state => state.quotesReducer);

    const handleProceed = () => {
        let plan = props.quote;

        let selections = [];
        let selection = {};

        if (plan) {
            selection['selection'] = plan.selection;
            selection['profileId'] = plan.selection && plan.selection.profileId;
            selection['selectedPlanName'] = plan.planName;
        }
        selections.push(selection);
        let requestData = {
            selections: selections.map((userSelection) => (userSelection.selection)),
            enquiryId: enquiryId
        }

        setIsLoading(true);

        userSelection(requestData).then((res) => {
            if (res.data) {
                if (res.data.next && res.data.next.type === "POPUP") {
                    // showPopup = true
                } else if (res.data.next && res.data.next.type === "REDIRECT") {
                    setIsLoading(false);
                    props.goToNext(res.data.next);
                }
            }
        });
    }

    let quote = props.quote;
    const { effectiveSaving, limitedPay, regularPay, savings } = quote && quote.effectiveSaving;

    return (
        <Modal
            visible={true}
            transparent={true}
            animationType="slide"
            onRequestClose={() => props.handleEffectiveSaving()}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.limitedPayPopup}>
                    <TouchableOpacity 
                        style={styles.closeButton}
                        onPress={() => props.handleEffectiveSaving()}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.closeButtonText}>×</Text>
                    </TouchableOpacity>
                    
                    <View style={styles.title}>
                        <View style={styles.left}>
                            <Text style={styles.titleText}>Save money with limited pay</Text>
                            <Text style={styles.subtitleText}>Pay for limited period of time, enjoy cover for full period</Text>
                        </View>
                        <View style={styles.imgWrap}>
                            <Image 
                                source={{ uri: quote && quote.providerLogo }} 
                                style={styles.providerLogo}
                                resizeMode="contain"
                            />
                        </View>
                    </View>
                    
                    <ScrollView style={styles.limitedPayArea} showsVerticalScrollIndicator={false}>
                        <View style={styles.limitedPayDetail}>
                            <View style={styles.tableHeader}>
                                <Text style={styles.headerText}>PAYMENT TYPE</Text>
                                <Text style={styles.headerText}>YEARLY PREMIUM</Text>
                                <Text style={styles.headerText}>PAYMENT TERM</Text>
                                <Text style={styles.headerText}>TOTAL PREMIUM</Text>
                            </View>
                            
                            <View style={styles.tableRow}>
                                <Text style={styles.cellText}>{regularPay && regularPay.paymentType}</Text>
                                <Text style={styles.cellText}>{regularPay && regularPay.premium ? `${regularPay.premium.unit} ${regularPay.premium.value}` : ''}</Text>
                                <Text style={styles.operatorText}>X</Text>
                                <Text style={styles.cellText}>{regularPay && regularPay.term ? `${regularPay.term.value} ${regularPay.term.unit}` : ''}</Text>
                                <Text style={styles.operatorText}>=</Text>
                                <Text style={[styles.cellText, styles.totalText]}>{regularPay && regularPay.totalPremium ? `${regularPay.totalPremium.unit} ${regularPay.totalPremium.value}` : ''}</Text>
                            </View>
                            
                            <View style={styles.tableRow}>
                                <Text style={styles.cellText}>{limitedPay && limitedPay.paymentType}</Text>
                                <Text style={styles.cellText}>{limitedPay && limitedPay.premium ? `${limitedPay.premium.unit} ${limitedPay.premium.value}` : ''}</Text>
                                <Text style={styles.operatorText}>X</Text>
                                <Text style={styles.cellText}>{limitedPay && limitedPay.term ? `${limitedPay.term.value} ${limitedPay.term.unit}` : ''}</Text>
                                <Text style={styles.operatorText}>=</Text>
                                <Text style={[styles.cellText, styles.totalText]}>{limitedPay && limitedPay.totalPremium ? `${limitedPay.totalPremium.unit} ${limitedPay.totalPremium.value}` : ''}</Text>
                            </View>
                            
                            <View style={styles.finalPriceContainer}>
                                <View style={styles.finalPrice}>
                                    <Text style={styles.finalPriceLabel}>Savings</Text>
                                    <Text style={styles.operatorText}>=</Text>
                                    <Text style={[styles.finalPriceValue, styles.redText]}>{savings ? `${savings.unit} ${savings.value}` : ''}</Text>
                                </View>
                                <View style={styles.finalPrice}>
                                    <Text style={styles.finalPriceLabel}>Effective Savings</Text>
                                    <Text style={styles.operatorText}>=</Text>
                                    <Text style={[styles.finalPriceValue, styles.greenText]}>{effectiveSaving}%</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.btnArea}>
                            <TouchableOpacity 
                                style={styles.cancelButton}
                                onPress={() => props.handleEffectiveSaving()}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.proceedButton}
                                onPress={() => handleProceed()}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.proceedButtonText}>Proceed</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
            {isLoading && (
                <View style={styles.loadingOverlay}>
                    <Text style={styles.loadingText}>Loading...</Text>
                </View>
            )}
        </Modal>
    );
}

export default EffectiveSaving;