import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Loader from '../../../../common/v2/loader/Loader';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';

export const LoadingAndErrorStates = ({
  isSignedLoader,
  isLoader,
  isOfflineDataAvailable,
  isError,
  errorMsg,
  style,
}) => {
  const Colors = getColors();

  if (isSignedLoader) {
    return (
      <SafeAreaView style={[styles.container, {backgroundColor: Colors.WHITE}]}>
        <Loader />
      </SafeAreaView>
    );
  }

  if (isLoader) {
    return (
      <SafeAreaView style={[styles.container, {backgroundColor: Colors.WHITE}]}>
        <Loader isLoader={true} />
      </SafeAreaView>
    );
  }

  if (!isOfflineDataAvailable) {
    return (
      <SafeAreaView style={[styles.container, {backgroundColor: Colors.WHITE}]}>
        <View style={style?.offlineContainer || styles.errorContainer}>
          <Text style={style?.offlineText || styles.errorText}>
            {Strings.THIS_POLICY_IS}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={[styles.container, {backgroundColor: Colors.WHITE}]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Oops!</Text>
          <Text style={styles.errorText}>
            {errorMsg || 'Something went wrong'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

