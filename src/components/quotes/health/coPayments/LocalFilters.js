import React from 'react';
import { View, Text, TouchableOpacity, Image, FlatList, Modal } from 'react-native';
import styles from './LocalFiltersStyle.js';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import { isAdnicPlan } from '../../../../utilities/QuoteUtils';
import Icons from '../../../../utilities/IconsV2.js';

const LocalFilters = (props) => {
    const {
        localFilters,
        healthCopaymentData,
        selectedCopaymentGroupId,
        quote,
        closePopup,
        applyLocalFilter,
    } = props;

    const onSelectGroup = (quote, copaymentGroupId) => {
        applyLocalFilter({
            planId: quote.planId,
            copaymentGroupId: copaymentGroupId,
        });
    };

    const getFilteredData = () => {
        if (!localFilters || !healthCopaymentData) {
            return [];
        }

        return localFilters
            .map((filter) => {
                const selectedCoPay = healthCopaymentData.find(
                    (filterCopayment) => filterCopayment.copaymentGroupId == filter.copaymentGroupId
                );

                if (!selectedCoPay) {return null;}

                let isChecked = false;
                if (selectedCopaymentGroupId) {
                    isChecked = filter.copaymentGroupId == selectedCopaymentGroupId;
                } else if (ValidationUtils.checkValueExists(quote.copaymentGroupId) && ValidationUtils.checkValueExists(filter.copaymentGroupId)) {
                    isChecked = quote && filter.copaymentGroupId == quote.copaymentGroupId;
                }

                return {
                    filter,
                    selectedCoPay,
                    isChecked,
                };
            })
            .filter(item => item !== null);
    };

    const formatPrice = (price) => {
        if (!price && price !== 0) {return '';}
        const formattedPrice = Math.round(price).toLocaleString();
        return `AED ${formattedPrice} YEARLY`;
    };

    const renderItem = ({ item }) => {
        const { filter, selectedCoPay, isChecked } = item;
        const isAdnic = isAdnicPlan(quote);

        let physician = null;
        let diagnosis = null;
        let pharmacy = null;
        let physiotherapy = null;
        let deductible = null;
        let coInsurance = null;

        // Laboratory Tests (copaymentId1), copayment_id == 6
        // OP Consultations (copaymentId2), copayment_id == 2
        // Pharmacy (copaymentId3),copayment_id == 3
        // Physiotherapy treatment (copaymentId4), copayment_id == 8
        // deductible 22
        // coInsurance 23
        if (isAdnic) {
            deductible = selectedCoPay.copaymentValueName6;
            coInsurance = selectedCoPay.copaymentValueName7;
        } else {
            physician = selectedCoPay.copaymentValueName2;
            diagnosis = selectedCoPay.copaymentValueName1;
            pharmacy = selectedCoPay.copaymentValueName3;
            physiotherapy = selectedCoPay.copaymentValueName4;
        }

        let copayName = `${physician ? `${physician} OP Consultations + ` : ''}${pharmacy ? `${pharmacy}Pharmacy + ` : ''}${diagnosis ? `${diagnosis} Lab Test + ` : ''}${physiotherapy ? `${physiotherapy} Physiotherapy` : ''}${deductible ? `${deductible} Deductible (in AED) + ` : ''}${coInsurance ? `${coInsurance} Pharmaceutical Co-insurance` : ''}`;

        return (
            <TouchableOpacity
                style={[styles.coPaymentListItem, isChecked && styles.activeItem]}
                onPress={() => onSelectGroup(quote, filter.copaymentGroupId)}
                activeOpacity={0.7}
            >
                <View style={styles.coPaymentListItemLeft}>
                    <Text style={styles.coPaymentListItemText}>{copayName}</Text>
                </View>
                <View style={styles.coPaymentListItemRight}>
                    <View style={styles.priceButton}>
                        <Text style={styles.priceButtonText}>{formatPrice(filter.premium)}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    if (localFilters && localFilters.length) {
        const filteredData = getFilteredData();

        return (
            <Modal
                visible={true}
                transparent={true}
                animationType="slide"
                onRequestClose={closePopup}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.coPaymentContainerBottom}>
                        <View style={styles.coPaymentContainerInner}>
                            <View style={styles.coPaymentContainerHeader}>
                                <Text style={styles.coPaymentTitle}>Co-Payments</Text>
                                <TouchableOpacity
                                    style={styles.btnCoPaymentClose}
                                    onPress={closePopup}
                                >
                                    <Image source={Icons.IC_CLOSEBLACK} style={styles.closeIcon} />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.coPaymentContainerBody}>
                                <FlatList
                                    data={filteredData}
                                    renderItem={renderItem}
                                    keyExtractor={(item, index) => index.toString()}
                                    contentContainerStyle={styles.coPaymentListSection}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        );
    }
    return null;
};

export default React.memo(LocalFilters);
