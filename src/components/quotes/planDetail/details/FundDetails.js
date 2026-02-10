import React, { useMemo, useCallback, memo } from 'react';
import { View, Text, TouchableOpacity, FlatList, Linking } from 'react-native';
import { styles } from './FundDetailsStyles';

const riskColors = {
    Moderate: 'riskColorModerate',
    Aggressive: 'riskColorAggressive',
    Conservative: 'riskColorConservative',
};

const colorClasses = ['bgColor1', 'bgColor2', 'bgColor3', 'bgColor4'];

const FundDetails = memo(({ data }) => {
    // Flatten the nested data structure for FlatList
    const flattenedData = useMemo(() => {
        const result = [];
        data?.content?.forEach((items) => {
            items?.subGroups?.forEach((item) => {
                result.push(item);
            });
        });
        return result;
    }, [data]);

    const renderFundItem = useCallback(({ item, index }) => {
        const riskColorStyle = item?.fundType ? styles[riskColors[item.fundType]] : null;
        const colorClass = colorClasses[index % colorClasses.length];

        return (
            <View style={styles.fundDetailsContainer}>
                <View style={styles.fundDetailsHeader}>
                    <View style={styles.fnBlock}>
                        <Text style={styles.fundTitle}>
                            <Text style={styles.fundName}>Fund Name :</Text>
                            {item.name}
                        </Text>
                        {item?.fundType && (
                            <View style={[styles.badgeRisk, riskColorStyle]}>
                                <Text style={[styles.badgeRisk, riskColorStyle]}>
                                    {item.fundType}
                                </Text>
                            </View>
                        )}
                    </View>
                    {item?.size > 0 && (
                        <View style={[styles.fundItemFlx, styles.fundSize]}>
                            <Text style={styles.fundTitle}>Fund Size :</Text>
                            <Text style={styles.fundTitleRight}>{item.size}</Text>
                        </View>
                    )}
                    {item?.fact_url && (
                        <TouchableOpacity
                            style={styles.buttonText}
                            onPress={() => Linking.openURL(item.fact_url)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.buttonTextLabel}>📄 Fact sheet</Text>
                        </TouchableOpacity>
                    )}
                </View>
                <View style={styles.fundDetailsBody}>
                    {item?.features?.map((feature, featureIndex) => (
                        <View style={styles.fundDetailsItems} key={featureIndex}>
                            <View style={[styles.fundDetailsItemsInner, styles[colorClass]]}>
                                <Text style={styles.perSmallText}>{feature?.key}</Text>
                                <Text style={styles.featureValue}>{feature?.value}</Text>
                            </View>
                        </View>
                    ))}
                </View>
            </View>
        );
    }, []);

    const keyExtractor = useCallback((item, index) => `${item.name}-${index}`, []);

    if (!flattenedData.length) {
        return null;
    }

    return (
        <FlatList
            data={flattenedData}
            renderItem={renderFundItem}
            keyExtractor={keyExtractor}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews={true}
            maxToRenderPerBatch={5}
            windowSize={10}
            initialNumToRender={5}
            contentContainerStyle={{ paddingBottom: 20 }}
        />
    );
});

export default FundDetails;
