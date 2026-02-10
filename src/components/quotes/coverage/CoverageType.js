import React from 'react';
import { View, Text, Image } from 'react-native';
import { useSelector } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import CustomTooltip from '../../../common/tooltip/CustomTooltip';
import Icons from '../../../utilities/IconsV2.js';
import styles from './CoverageTypeStyle';

const CoverageType = ({ quote }) => {
    const { healthCoverageType } = useSelector((state) => state.quotesReducer);

    const [selectedCoverageType] = healthCoverageType?.filter(coverage => coverage.id === quote?.coverageTypeId) || [];
    const isClinicOnly = selectedCoverageType?.id === 1 || quote?.coverageTypeId === 1;

    if (!quote?.coverageType && !quote?.coverageTypeId) {
        return null;
    }

    // Show badge-style UI for Clinic Only
    if (isClinicOnly) {
        return (
            <View style={styles.badgeTop}>
                <LinearGradient
                    colors={['#cffcfd', '#f2f7f7', '#cffcfd']}
                    locations={[0, 0.53, 1]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.badgeContainer}
                >
                    <View style={styles.badgeBody}>
                        <Text style={styles.badgeText}>{selectedCoverageType?.name}</Text>
                        {selectedCoverageType?.description && (
                            <CustomTooltip text={selectedCoverageType?.description} width={250}>
                                <Image
                                    source={Icons.IC_INFORMATION}
                                    style={styles.badgeIcon}
                                    resizeMode="contain"
                                />
                            </CustomTooltip>
                        )}
                    </View>
                    <View style={styles.badgeTriangle} />
                </LinearGradient>
            </View>
        );
    }

    // Default UI for other coverage types
    return (
        <View style={styles.container}>
            <Text style={styles.coverageText}>
                {selectedCoverageType?.name}
            </Text>
            {selectedCoverageType?.description && (
                <View style={styles.toolContainer}>
                    <CustomTooltip text={selectedCoverageType?.description} width={250}>
                        <Image
                            source={Icons.IC_INFORMATION}
                            style={styles.icon}
                            resizeMode="contain"
                        />
                    </CustomTooltip>
                </View>
            )}
        </View>
    );
};

export default CoverageType;
