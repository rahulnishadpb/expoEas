import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import FormatUtils from '../../../utilities/FormatUtils';
import Configs from '../../../api/Configs.js';
import { styles } from './headerStyle';

export default function CallStrip(props) {
    const [showCallStrip, setShowCallStrip] = React.useState(false);

    useEffect(() => {
        // const shouldShowCallStrip = FormatUtils.isTimeInRange(19, 0, 21, 30) && props?.enquiry;
        // setShowCallStrip(shouldShowCallStrip);
    }, []);

    const handleCallPress = () => {
        Linking.openURL(`tel:${Configs.callNumber}`);
    };

    if (!showCallStrip) {
        return null;
    }

    return (
        <View style={styles.staticStrip}>
            <TouchableOpacity onPress={handleCallPress} activeOpacity={0.7}>
                <Text style={styles.callStripText}>{`Need help? Call ${Configs.callNumber}`}</Text>
            </TouchableOpacity>
        </View>
    );
}
