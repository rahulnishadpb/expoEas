import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { styles } from './GenericPopupStyle';

export default function GenericPopup({ toggleSpotiiPopup, countryProductId, ...rest }) {
    let value = 0;
    switch (rest.from) {
        case 'investment':
            value = 3;
            break;

        case 'fallback':
            value = 2;
            break;

        default:
            break;
    }
    
    if (value == 2) {
        return (
            <View style={styles.fallbackPopup} id={`fallback-${countryProductId}`}>
                <View style={styles.fallbackPopupWrapper}>
                    <View style={[styles.fallbackBodyWp, rest.from == 'fallback' ? styles.fallbackDetails : null]}>
                        {rest.content}
                    </View>
                </View>
            </View>
        );
    } else if (value == 3) {
        return (
            <View style={styles.wellxPopup}>
                <View style={styles.wellxPopupWrapper}>
                    <View style={styles.wellxPopupInnerWrapper}>
                        <View style={styles.wellxHeader}>
                            <Text style={styles.textConfirm}>Please Confirm</Text>
                        </View>
                        <View style={styles.wellxBody}>
                            {rest.content}
                        </View>
                    </View>
                </View>
            </View>
        );
    }
    
    return null;
}
