import React from "react";
import { View, TouchableOpacity, Text, ScrollView } from "react-native";
import { getJourneyTabs } from "../utils/formHelpers";
import { styles } from "./style";

const JourneyTabs = (props) => {
    const { productId, productSubTypeId, activeFormType, setActiveFormType, url } = props;

    const journeyTabs = getJourneyTabs(productId, productSubTypeId, url);
    if (!journeyTabs) return null;

    const handleTabChange = (countryProductId) => {
        setActiveFormType(countryProductId);
    };

    return (
        <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.formTabHeader}
            contentContainerStyle={styles.formTabHeaderContent}
        >
            {journeyTabs.map((tab) => {
                const isActiveTab = tab.countryProductId === activeFormType;
                return (
                    <TouchableOpacity
                        key={tab.countryProductId}
                        style={[
                            styles.tabButton,
                            isActiveTab && styles.tabButtonActive,
                            tab.className && styles[tab.className]
                        ]}
                        onPress={() => handleTabChange(tab.countryProductId)}
                    >
                        <Text style={[
                            styles.tabButtonText,
                            isActiveTab && styles.tabButtonTextActive
                        ]}>
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
};

export default JourneyTabs;
