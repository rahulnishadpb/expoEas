import React, { memo } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import SumAssuredPopup from './SumAssuredPopup';
import useToggle from '../../../../hooks/useToggle.hook.js';
import { useQuotesAndEnquiriesContext } from '../../withQuotesInitPage.js';
import FormatUtils from '../../../../utilities/FormatUtils.js';
import { styles } from './SumInsuredStyles.js';
import Icons from '../../../../utilities/IconsV2.js';

const SumInsured = memo(({ quote }) => {
    const [currentValue, setToggleValue] = useToggle();
    const { getQuotesData } = useQuotesAndEnquiriesContext();
    const value = quote?.basicSumInsured?.id;

    return (
        <View>
            <View style={styles.sumInsuredSection}>
                <Text style={styles.sumInsuredTitle}>
                    Sum Insured (AED):
                </Text>
                <View style={styles.sumInsuredRight}>
                    <Text style={styles.sumInsuredValue}>
                        {FormatUtils.formatter.format(value)}
                    </Text>
                    <TouchableOpacity
                        style={styles.sumInsuredButton}
                        onPress={setToggleValue}
                        activeOpacity={0.7}
                    >
                        <Image
                            source={Icons.IC_PEN}
                            style={styles.iconPen}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>
            </View>
            {currentValue && (
                <SumAssuredPopup
                    updatePopupState={setToggleValue}
                    basicSumInsured={quote?.basicSumInsured}
                    planId={quote?.planId}
                    getQuotes={getQuotesData}
                />
            )}
        </View>
    );
});

export default SumInsured;
