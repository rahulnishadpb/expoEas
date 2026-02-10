import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { applyFilters, saveFiltersSort } from "../actions/filterPopupActions";
import { setEnquiries } from '../actions/QuoteActions';
import { findEnquiry, updateEnquiryFilters, updateFilters } from '../../../utilities/QuoteUtils';
import { SAVE_MONEY, SAVE_UPTO } from '../../../utilities/Constants';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage';
import TitleAndDetails from './TitleAndDetails';
import styles from './SaveUptoModalStyle';

const SaveUptoModal = (props) => {
    const { setShowModal } = props;
    const { quotes, enquiries, enquiryId, refUrl } = useSelector(state => state.quotesReducer);
    const { filters, sorts } = useSelector(state => state.filterpopupReducer);
    const enquiry = findEnquiry(enquiries, enquiryId)
    const dispatch = useDispatch();
    const [limitedPayData, setLimitedPayData] = useState([]);
    const [selectedPayTerm, setSelectedPayTerm] = useState(null);
    const { getQuotesData } = useQuotesAndEnquiriesContext();

    useEffect(() => {
        if (quotes) {
            const limitedPayDropDownData = quotes?.flatMap(quote => quote?.limitedPayDropDown ?? []);
            setLimitedPayData(limitedPayDropDownData);
        }
    }, [quotes]);

    const updatedFilterSort = (filter, sort) => dispatch(saveFiltersSort(filter, sort));
    const updateEnquiries = (updateData) => dispatch(setEnquiries(updateData));

    const handleOptionSelect = (option) => {
        setSelectedPayTerm(option);
    };

    const handleSubmit = async () => {
        const updatedFilter = updateFilters(25, filters, data => ({
            ...data,
            values: [selectedPayTerm && selectedPayTerm?.id?.toString()]
        }));
        
        try {
            setShowModal(false);
            const response = await applyFilters(enquiryId, updatedFilter, sorts, null, enquiry, refUrl);
            const updatedEnquiry = {...enquiry, filters: updatedFilter}
            
            if (response?.success) {
                await getQuotesData(updatedEnquiry);
                updatedFilterSort(updatedFilter, sorts);
                updateEnquiryFilters(enquiries, enquiryId, updatedFilter, updateEnquiries);
            }
        } catch (error) {
            console.error('Error applying filters:', error);
        }
    };

    return (
        <Modal
            visible={true}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShowModal(false)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.closeButtonText}>×</Text>
                        </TouchableOpacity>
                    </View>
                    
                    <ScrollView 
                        style={styles.modalContent} 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContentContainer}
                        bounces={false}
                    >
                        <TitleAndDetails />
                        
                        <View style={styles.cardsContainer}>
                            {limitedPayData?.map(option => (
                                <SaveUptoOption
                                    option={option}
                                    selectedPayTerm={selectedPayTerm}
                                    handleOptionSelect={handleOptionSelect}
                                    key={option?.id}
                                />
                            ))}
                        </View>
                    </ScrollView>
                    
                    <View style={styles.modalFooter}>
                        <TouchableOpacity
                            style={[
                                styles.submitButton,
                                !selectedPayTerm && styles.submitButtonDisabled
                            ]}
                            onPress={handleSubmit}
                            disabled={!selectedPayTerm}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.submitButtonText,
                                !selectedPayTerm && styles.submitButtonTextDisabled
                            ]}>
                                {SAVE_MONEY}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
};

const SaveUptoOption = ({ option, selectedPayTerm, handleOptionSelect }) => {
    const isSelected = selectedPayTerm?.id === option?.id;

    return (
        <TouchableOpacity
            style={[
                styles.cardInner,
                isSelected && styles.cardInnerSelected
            ]}
            onPress={() => handleOptionSelect(option)}
            activeOpacity={0.8}
        >
            <View style={styles.cardYear}>
                <View style={styles.circle} />
                <Text style={styles.yearText}>{option?.id} Yrs</Text>
            </View>
            <View style={styles.offerSection}>
                <Text style={styles.offerText}>{SAVE_UPTO}</Text>
                <View style={styles.offerShape}>
                    <Text style={styles.offerValue}>{option?.info}%</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default SaveUptoModal;