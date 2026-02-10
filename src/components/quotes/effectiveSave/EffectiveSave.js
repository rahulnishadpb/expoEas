import React, {useState} from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EffectiveSaving from "./EffectiveSaving";
import styles from './EffectiveSaveStyle';

const EffectiveSave = ({effectiveSaving, isPayTermAvailable, handleEffectiveSavingPopup}) => {
    const [effectiveSavingPopup, setEffectiveSavingPopup] = useState(false);


    return (
        <View style={styles.container}>
            <TouchableOpacity 
                style={styles.effectiveSaving}
                onPress={handleEffectiveSavingPopup}
                activeOpacity={0.7}
            >
                {
                    effectiveSaving?.effectiveSaving
                    && (
                        <View style={styles.effectiveContent}>
                            <Text style={styles.effectiveText}>
                                Effective Saving{" "}
                                <Text style={styles.effectivePercentage}>
                                    {effectiveSaving.effectiveSaving}%
                                </Text>
                            </Text>
                        </View>
                    )
                }
            </TouchableOpacity>
            {
                effectiveSavingPopup && <EffectiveSaving />
            }
        </View>
    );
}
export default EffectiveSave;
