import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import useUserFormContext from '../../../hooks/useUserFormContext';
import dayJs from '../../../../utils/dayJs';
import { styles } from './style';

const HomeVisitThankYou = () => {
    const {
        state = {},
    } = useUserFormContext();
    const { homeVisitThankYouScreen = { redirectUrl: '' }, form = [] } = state;
    const values = {};

    form?.forEach((screen) => {
        screen.screen?.forEach((fields) => {
            fields.fields?.forEach((field) => {
                values[field.fieldId] = field.value;
            });
        });
    });
    
    const { city = { name: '' }, locality = { name: '' }, homeVisitTimeSlot = '' } = values;
    const timeSlots = homeVisitTimeSlot?.split(',');

    const getFormattedDate = () => {
        if (timeSlots.length == 0) return;
        const date = new Date(timeSlots[0]);
        const formattedDate = `${dayJs(date).format('dddd')}, ${dayJs(date).format('D MMMM')}`;
        return formattedDate;
    };

    const getFormattedTimeSlot = () => {
        if (timeSlots.length == 0) return;
        const startTime = dayJs(new Date(timeSlots[0])).format('hh:mm A');
        const endTime = dayJs(new Date(timeSlots[1])).format('hh:mm A');
        return `${startTime} - ${endTime}`;
    };

    const handleCTA = () => {
        if (!homeVisitThankYouScreen.redirectUrl) {
            console.error('redirectUrl not found!');
            return;
        }
        // For React Native, you would use Linking.openURL or navigation
        console.log('Navigate to:', homeVisitThankYouScreen.redirectUrl);
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.cardScheduled}>
                <View style={styles.scImgBlock}>
                    <Image
                        source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/thakyou.svg' }}
                        style={styles.thankYouImage}
                        resizeMode="contain"
                    />
                </View>
                <Text style={styles.scTopTitle}>
                    Home Visit Scheduled!
                </Text>
                <Text style={styles.scMidTitle}>
                    Our advisor will get in touch with you before visiting
                </Text>
                <Text style={styles.scTitle}>
                    We'll visit you on:
                </Text>
                <View style={styles.ulBox}>
                    <View style={styles.liItems}>
                        <Image
                            source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/calendar.svg' }}
                            style={styles.boxUlIcon}
                            resizeMode="contain"
                        />
                        <Text style={styles.boxLiTitle}>{getFormattedDate()}</Text>
                    </View>
                    <View style={styles.liItems}>
                        <Image
                            source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/clock.svg' }}
                            style={styles.boxUlIcon}
                            resizeMode="contain"
                        />
                        <Text style={styles.boxLiTitle}>{getFormattedTimeSlot()}</Text>
                    </View>
                    <View style={styles.liItems}>
                        <Image
                            source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/pin-location.svg' }}
                            style={styles.boxUlIcon}
                            resizeMode="contain"
                        />
                        <Text style={styles.boxLiTitle}>{`${locality.name}, ${city.name}`}</Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.buttonBlue}
                    onPress={handleCTA}
                >
                    <Text style={styles.buttonText}>View plans online</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default HomeVisitThankYou;
