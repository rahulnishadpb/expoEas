import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import styles from './TravelStartDayPopupStyle.js';
import { useNavigation } from '@react-navigation/native';
import RouteKeys from '../../../../utilities/keys/RouteKeys.js';

const TravelStartDayPopup = ({ showPopup, togglePop }) => {
    const { enquiryId, countryProductId, refUrl } = useSelector(state => state.quotesReducer);
    const navigation = useNavigation();

    const handleClick = () => {
        togglePop(false);
        navigation.navigate(RouteKeys.EDIT_INFO, {
            countryProductId: countryProductId,
            enquiryId: enquiryId,
            refUrl: refUrl,
        });
    }

    return (
        <Modal
            visible={showPopup}
            transparent={true}
            animationType="fade"
            onRequestClose={() => togglePop(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.popupContainer}>
                    <View style={styles.popupContent}>
                        <Text style={styles.messageText}>
                            This quotation is invalid as travel start date can not be previous date.
                        </Text>
                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleClick}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.buttonText}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}
export default TravelStartDayPopup;
