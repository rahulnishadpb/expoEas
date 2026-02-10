import React, { memo } from "react";
import { View, Text, Image } from "react-native";
import { styles } from './RakBadgeStyles';
import Icons from '../../../../utilities/IconsV2';

const RakBadge = memo(({ data }) => {
    return (
        <View style={styles.badgeGreen}>
            <View style={styles.rkBadgeSvg}>
                <Image 
                    style={styles.imageFluid} 
                    source={Icons.IC_VISA_REJECT}
                    resizeMode="contain"
                />
            </View>
            <View style={styles.rkData}>
                <View style={styles.checkIcn}>
                    <Image 
                        style={styles.imageFluid} 
                        source={Icons.CheckIco}
                        resizeMode="contain"
                    />
                </View>
                <Text style={styles.badgeText}>{data}</Text>
            </View>
        </View>
    );
});

export default RakBadge;