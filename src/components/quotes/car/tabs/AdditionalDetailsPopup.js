import React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useDetailTab } from '../../../v2/quotesV2/HOC/ProductWise_Json/TabsHOC';
import FormFields from '../../../v2/quotesV2/HOC/form/FormFields';
import { styles } from './AdditionalDetailsPopupStyle.js';

const AdditionalDetailsPopup = ({ onClose }) => {

    const {
        tabData,
        moveToNextTab,
        activeTab,
        onClosePopup,
    } = useDetailTab();

    const selectedTab = tabData?.find(item => item.id === activeTab);
    let label = selectedTab?.json?.next?.label;

    return (
        <Modal
            visible={true}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <TouchableOpacity 
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                />
                <View style={styles.modalContainer}>
                    <View style={styles.modalBody}>
                        <View style={styles.header}>
                            <Text style={styles.headerText}>
                                Enter the details to see comprehensive plans:
                            </Text>
                            <TouchableOpacity
                                style={styles.closeButton}
                                onPress={onClose}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.closeButtonText}>×</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView 
                            style={styles.body}
                            contentContainerStyle={styles.bodyContent}
                            showsVerticalScrollIndicator={false}
                        >
                            <View style={styles.formContainer}>
                                {selectedTab?.json?.forms?.map((form, formIndex) => (
                                    <React.Fragment key={formIndex}>
                                        {form.fields?.map((field) => (
                                            !!field?.attributes?.isFieldVisible && (
                                                <FormFields key={field.fieldId} field={field} />
                                            )
                                        ))}
                                    </React.Fragment>
                                ))}
                            </View>
                        </ScrollView>
                        <TouchableOpacity
                            style={styles.submitButton}
                            onPress={() => moveToNextTab(selectedTab, label)}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.submitButtonText}>SUBMIT</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default AdditionalDetailsPopup;
