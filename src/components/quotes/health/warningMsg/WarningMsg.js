import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from './WarningMsgStyle';
import Icons from '../../../../utilities/IconsV2';

const WarningMsg = ({ message }) => {
    if (!message?.description) {
        return null;
    }
    return (
        <View style={styles.primiumSec}>
            <View style={styles.primiumSecInner}>
                <Image
                    source={message?.icon || Icons.IC_INFORMATION}
                    style={styles.iconLight}
                    resizeMode="contain"
                />
                <Text style={styles.primiumSecTitle}>{message?.description}</Text>
            </View>
        </View>
    );
};

export default React.memo(WarningMsg);
