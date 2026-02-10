import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { findEnquiry } from '../../../utilities/QuoteUtils';
import { LIMITED_PAY_DESCRIPTION, LIMITED_PAY_TITLE } from '../../../utilities/Constants';
import styles from './TitleAndDetailsStyle';

const TitleAndDetails = () => {
    const { enquiries, enquiryId } = useSelector(state => state.quotesReducer);
    const enquiry = findEnquiry(enquiries, enquiryId)

    const { name, age } = enquiry || {};

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{LIMITED_PAY_TITLE}</Text>
                <Text style={styles.subtitle}>{LIMITED_PAY_DESCRIPTION}</Text>
            </View>

            <View style={styles.badge}>
                <View style={styles.badgeContent}>
                    <TouchableOpacity 
                        style={styles.badgeLeft}
                        onPress={() => {
                            // Note: close() function is not defined in the original component
                            // You may need to pass this as a prop or implement it
                            console.log('Close action triggered');
                        }}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.badgeLeftText}>{name}</Text>
                    </TouchableOpacity>
                    <Text style={styles.badgeRight}>{age} Yrs</Text>
                </View>
            </View>
        </View>
    )
};

export default TitleAndDetails;