import React, {memo} from 'react';
import { View, Text } from 'react-native';
import CarQuote from './CarQuote';
import { useQuotesAndEnquiriesContext } from '../withQuotesInitPage.js';
import { styles } from './CarQuotesCardStyle.js';

const CarQuotesCard = memo((props) => {
    const { selectedTab } = useQuotesAndEnquiriesContext();
    const { quote } = props;

    const { isFirstPbAdvantage, isFirstNonPbAdvantage, title, isFirst, isWithinBounds, isFirstFalse } = quote || {};
    return (
        <View>
            {isFirstPbAdvantage && (
                <View style={styles.separator}>
                    <Text style={styles.separatorText}>PB Advantage Plans</Text>
                </View>
            )}
            {isFirstNonPbAdvantage && (
                <View style={styles.separator}>
                    <Text style={styles.separatorText}>Other Plans</Text>
                </View>
            )}
            {selectedTab !== 1 && (
                <View>
                    {isFirst && isWithinBounds && (
                        <View style={styles.planTailored}>
                            <Text style={styles.planTailoredText}>Plan(s) tailored to your search criteria</Text>
                        </View>
                    )}
                    {isFirstFalse && (
                        <View style={styles.planTailored}>
                            <Text style={styles.planTailoredText}>Other exciting plan(s) beyond your search criteria</Text>
                        </View>
                    )}
                </View>
            )}
            {/* <View style={styles.cardContainer}> */}
            <View>
                <CarQuote quote={quote} />
            </View>
        </View>
    );
})

export default CarQuotesCard;
