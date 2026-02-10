import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, useWindowDimensions } from 'react-native';
import { SvgUri } from 'react-native-svg';
import styles from './WhatWeLoveAndKnowStyle';

const ContentWithMore = ({ title, content, maxLength }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    if (!content) {
        return null;
    }

    // Always show More button if content exists - this ensures consistent behavior
    // Only truncate if content is longer than maxLength
    const shouldTruncate = content.length > maxLength && !isExpanded;
    const displayText = shouldTruncate ? content.substring(0, maxLength) : content;

    // Always show the More/Show Less button for any content
    return (
        <View style={styles.textRow}>
            <Text
                style={styles.textContent}
                numberOfLines={isExpanded ? undefined : 1}
                ellipsizeMode="tail"
            >
                <Text style={styles.sectionTitle}>{title} </Text>
                {displayText}
                {shouldTruncate && '...'}
            </Text>
            <TouchableOpacity
                onPress={() => setIsExpanded(!isExpanded)}
                activeOpacity={0.7}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
                <Text style={styles.moreButton}>
                    {isExpanded ? 'Show Less' : 'More'}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const WhatWeLoveAndKnow = ({ whatWeLove, whatYouKnow }) => {
    const { width } = useWindowDimensions();
    const isMobile = width < 768;
    const contentLength = isMobile ? 100 : 130;

    // Prepare data for FlatList
    const sections = [];

    if (whatYouKnow) {
        sections.push({
            id: 'whatYouKnow',
            type: 'know',
            title: 'What you should know?',
            content: whatYouKnow,
            iconUri: 'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/Health-component-images/icon-hand.svg',
            style: styles.knowSection,
        });
    }

    if (whatWeLove && whatWeLove !== 'Integration') {
        sections.push({
            id: 'whatWeLove',
            type: 'love',
            title: 'What we love?',
            content: whatWeLove,
            iconUri: 'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/Health-component-images/Icon-heart.svg',
            style: styles.loveSection,
        });
    }

    const renderSection = ({ item }) => (
        <View style={[styles.sectionItem, item.style]}>
            <View style={styles.iconContainer}>
                <SvgUri
                    uri={item.iconUri}
                    width={12}
                    height={12}
                />
            </View>
            <View style={styles.contentContainer}>
                <ContentWithMore title={item.title} content={item.content} maxLength={contentLength} />
            </View>
        </View>
    );

    if (sections.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={sections}
                renderItem={renderSection}
                keyExtractor={item => item.id}
                scrollEnabled={false}
            />
        </View>
    );
};

export default WhatWeLoveAndKnow;
