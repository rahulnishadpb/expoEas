import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import {WebView} from 'react-native-webview';

const ErrorBanner = ({errorHtml}) => {
  return (
    <View style={styles.bannerContainer}>
      <View style={styles.webviewWrapper}>
        <WebView
          originWhitelist={['*']}
          source={{html: errorHtml}}
          scalesPageToFit={true}
          style={styles.webview}
        />
      </View>
    </View>
  );
};

// Styles
const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  bannerContainer: {
    marginVertical: 20,
    width: width * 0.9,
  },
  webviewWrapper: {
    height: 60, // Adjust banner height
    borderWidth: 1,
    borderColor: 'blue',
    borderRadius: 8,
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
  },
  footerText: {
    fontSize: 18,
    marginTop: 20,
  },
});

export default ErrorBanner;
