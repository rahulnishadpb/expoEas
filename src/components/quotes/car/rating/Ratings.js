import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './RatingsStyle';

const Rating = ({ rating }) => {
    if (!!rating) {
        return (
            <View style={styles.floatBadgeTop}>
                <Text style={styles.starIcon}>★</Text>
                <Text style={styles.ratingText}>{rating}</Text>
            </View>
        );
    }
    return null;
};

export default Rating;
