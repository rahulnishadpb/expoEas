import React, { memo } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { PLAN_DETAILS } from '../../../../utilities/Constants';
import withPlanDetails from '../../hoc/WithPlanDetails';
import { styles } from './KeyFeaturesStyles.js';

const KeyFeatures = memo(({ features, handleDetailsButtonClick, quote }) => {
    const renderFeatureItem = ({ item }) => (
        <View style={styles.featureItem}>
            <View style={styles.checkmarkContainer}>
                <Text style={styles.checkmarkIcon}>✓</Text>
            </View>
            <Text style={styles.featureText}>{item.displayName}</Text>
        </View>
    );

    const keyExtractor = (item, index) => `${item.displayName}-${index}`;

    return (
        <View style={styles.container}>
            <Text style={styles.keyFeatureText}>Key Features :</Text>
            <FlatList
                data={features}
                renderItem={renderFeatureItem}
                keyExtractor={keyExtractor}
                horizontal
                showsHorizontalScrollIndicator={false}
                scrollEnabled={true}
                contentContainerStyle={styles.featuresList}
            />
            <TouchableOpacity
                style={styles.moreButton}
                onPress={() => handleDetailsButtonClick(quote, PLAN_DETAILS)}
                activeOpacity={0.8}
            >
                <Text style={styles.moreButtonText}>+ More</Text>
            </TouchableOpacity>
        </View>
    );
});

export default withPlanDetails(KeyFeatures);
