import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import FormatUtils from '../../../utilities/FormatUtils';
import styles from './InvestmentDetailPopupStyle';

const InvestmentDetailsPopup = ({ quote, onPopupButtonClick, setShowInvestmentPopup, countryProductId }) => {
    const title = countryProductId === 4 ? 'Your Investment Details' : 'Your Plan Details';
    const key = countryProductId === 4 ? 'investment' : 'coverage'
    const note = `The ${key} amount relies on the Basic Sum Insured. You have the option to modify the Sum Insured on the subsequent screen.`;
    const investedKey = countryProductId === 4 ? `Amount Invested ${quote?.paymentFrequency?.unit}` : 'Yearly Premium Amount'

    return (
        <Modal
            visible={true}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowInvestmentPopup(false)}
        >
            <View style={styles.modalOverlay}>
                <TouchableOpacity 
                    style={styles.dialogOuter}
                    onPress={() => setShowInvestmentPopup(false)}
                    activeOpacity={1}
                />
                <View style={styles.invBody}>
                    <View style={styles.invHeader}>
                        <Text style={styles.headerTitle}>{title}</Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShowInvestmentPopup(false)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.closeButtonText}>×</Text>
                        </TouchableOpacity>
                    </View>
                    
                    <ScrollView style={styles.invUl} showsVerticalScrollIndicator={false}>
                        {quote?.basicSumInsured?.label && (
                            <View style={styles.invLi}>
                                <Text style={styles.invLiLeft}>
                                    {quote?.basicSumInsured?.label} :
                                </Text>
                                <Text style={styles.invLiRight}>
                                    {quote?.basicSumInsured?.unit} {FormatUtils.formatter.format(quote?.basicSumInsured?.id)} (USD {FormatUtils.formatter.format(quote?.basicSumInsured?.USDRate)})
                                </Text>
                            </View>
                        )}
                        
                        <View style={styles.invLi}>
                            <Text style={styles.invLiLeft}>
                                {investedKey}
                            </Text>
                            <Text style={styles.invLiRight}>
                                {quote?.payableAmount?.unit} {FormatUtils.formatter.format(quote?.payableAmount?.id)} (USD {FormatUtils.formatter.format(quote?.payableAmount?.id * 0.27173913)})
                            </Text>
                        </View>
                        
                        <View style={styles.invLi}>
                            <Text style={styles.invLiLeft}>
                                Policy Term:
                            </Text>
                            <Text style={styles.invLiRight}>
                                {quote?.selection?.term} Years
                            </Text>
                        </View>
                        
                        <View style={styles.invLi}>
                            <Text style={styles.invLiLeft}>
                                Premium Paying Term:
                            </Text>
                            <Text style={styles.invLiRight}>
                                {quote?.selection?.payTerm === null ? quote?.selection?.term : quote?.selection?.payTerm} Years
                            </Text>
                        </View>
                    </ScrollView>
                    
                    <View style={styles.invNote}>
                        <Text style={styles.noteDescription}>
                            <Text style={styles.noteText}>Note:</Text>
                            {note}
                        </Text>
                    </View>
                    
                    <View style={styles.invFooter}>
                        <TouchableOpacity 
                            style={styles.proceedButton}
                            onPress={onPopupButtonClick}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.proceedButtonText}>Click to Proceed</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

export default InvestmentDetailsPopup;