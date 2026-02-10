import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { frequencyOptions } from '../../../utilities/Constants';
import { findEnquiry } from '../../../utilities/QuoteUtils';
import styles from './PaymentFrequencyPopupStyle';

const PaymentFrequencyPopup = ({ 
    isVisible, 
    onClose, 
    onFrequencySelect, 
    availableFrequencies = [],
    quote 
}) => {
    const { enquiryId, enquiries } = useSelector(state => state.quotesReducer);
    const enquiry = findEnquiry(enquiries, enquiryId);
    const [selectedFrequency, setSelectedFrequency] = useState(null);

    // Filter frequency options to only show available ones
    const availableOptions = frequencyOptions.filter(option => 
        availableFrequencies.some(available => available.id === option.id)
    );

    const handleFrequencySelect = (frequency) => {
        setSelectedFrequency(frequency);
    };

    const handleProceed = () => {
        if (selectedFrequency && onFrequencySelect) {
            onFrequencySelect(selectedFrequency);
        }
        onClose();
    };

    if (!isVisible) return null;

    return (
        <Modal
            visible={isVisible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlayWrap}>
                <TouchableOpacity 
                    style={styles.displayTable}
                    onPress={onClose}
                    activeOpacity={1}
                >
                    <TouchableOpacity 
                        style={styles.overlayContentArea}
                        onPress={(e) => e.stopPropagation()}
                        activeOpacity={1}
                    >
                        <View style={styles.popupContainer}>
                            {/* Close Button */}
                            <TouchableOpacity
                                style={styles.closeButton}
                                onPress={onClose}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.closeButtonText}>×</Text>
                            </TouchableOpacity>
                            
                            {/* Header Section */}
                            <View style={styles.headerSection}>
                                <View style={styles.headingContainer}>
                                    <Text style={styles.popupTitle}>
                                        The payment frequency you have selected is not available in this plan
                                    </Text>

                                    <Text style={styles.popupSubtitle}>
                                        Please select any of the following:
                                    </Text>
                                </View>
                            </View>

                            {/* Frequency Options */}
                            <ScrollView style={styles.frequencyOptions} showsVerticalScrollIndicator={false}>
                                {availableOptions.map((option) => (
                                    <TouchableOpacity
                                        key={option.id}
                                        style={[
                                            styles.frequencyOption,
                                            selectedFrequency?.id === option.id && styles.frequencyOptionSelected
                                        ]}
                                        onPress={() => handleFrequencySelect(option)}
                                        activeOpacity={0.7}
                                    >
                                        <Text style={[
                                            styles.frequencyOptionText,
                                            selectedFrequency?.id === option.id && styles.frequencyOptionTextSelected
                                        ]}>
                                            {option.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            {/* Proceed Button */}
                            <View style={styles.proceedButtonContainer}>
                                <TouchableOpacity
                                    style={[
                                        styles.proceedButton,
                                        !selectedFrequency && styles.proceedButtonDisabled
                                    ]}
                                    onPress={handleProceed}
                                    disabled={!selectedFrequency}
                                    activeOpacity={0.8}
                                >
                                    <Text style={[
                                        styles.proceedButtonText,
                                        !selectedFrequency && styles.proceedButtonTextDisabled
                                    ]}>
                                        Proceed
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableOpacity>
                </TouchableOpacity>
            </View>
        </Modal>
    );
};

export default PaymentFrequencyPopup;
