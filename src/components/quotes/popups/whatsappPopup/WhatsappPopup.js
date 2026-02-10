import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { styles } from './WhatsappPopupStyle';
import { whatsappEnableApi } from '../../../v2/quotesV2/api/quoteApiCall';

const WhatsappPopup = (props) => {

    const submitResponse = (value) => {
        let reqData = {
            enquiryId: props.enquiryId,
            isWhatsappEnable: parseInt(value),
            refUrl: props.refUrl,
            countryProductId: props.countryProductId
        }

        whatsappEnableApi(reqData);
        props.toggleWhatsappPopup(false);
    }

    return (
        <Modal
            visible={props.showWhatsappPopup}
            transparent={true}
            animationType="fade"
            onRequestClose={() => props.toggleWhatsappPopup(false)}
        >
            <View style={styles.comparePopup}>
                <View style={styles.watsappPopup}>
                    <View style={styles.watsappPopupContent}>
                        <View style={styles.watsappIcon}>
                            <View style={styles.whatsappIconContainer}>
                                {/* WhatsApp Icon - Using a simple circle with text for now */}
                                <Text style={styles.whatsappIconText}>📱</Text>
                            </View>
                        </View>
                        <View style={styles.info}>
                            <Text style={styles.infoText}>
                                Now get instant assistance with all your insurance needs directly on WhatsApp.
                            </Text>
                            <Text style={styles.infoText}>
                                Get all the updates and your questions answered.
                            </Text>
                        </View>
                        <View style={styles.activate}>
                            <Text style={styles.activateTitle}>Would you like to activate this service?</Text>
                            <View style={styles.btnWrap}>
                                <TouchableOpacity 
                                    style={styles.btnTertiary}
                                    onPress={() => submitResponse(1)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.btnTertiaryText}>Yes</Text>
                                </TouchableOpacity>
                                <TouchableOpacity 
                                    style={styles.btnOutline}
                                    onPress={() => submitResponse(0)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.btnOutlineText}>No</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default WhatsappPopup;