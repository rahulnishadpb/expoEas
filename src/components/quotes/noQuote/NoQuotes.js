import React from 'react';
import FastImage from '@d11/react-native-fast-image';
import { View, Text } from 'react-native';
import styles from './NoQuoteStyles';

const NoQuote = ({ text, className, isInbound, isOutbound }) => {
    return (
        <View style={[styles.container, className && styles[className]]}>
            <View style={styles.errorContainer}>
                <View style={styles.imageContainer}>
                    <FastImage
                        style={{ height: 250, width: 250 }}
                        source={{
                            uri: 'https://cdn.policybazaar.ae/pbuae/images/no-data-found-img-mobile-app-(1).gif',
                        }}
                        resizeMode={FastImage.resizeMode.contain}
                    />
                </View>
                <Text style={styles.title}>{text}</Text>
                {!isInbound && !isOutbound && (
                    <Text style={styles.subtitle}>Modify filters to get results</Text>
                )}
            </View>
        </View>
    );
};

NoQuote.defaultProps = {
    text: 'No results matching your search',
};

export default NoQuote;
