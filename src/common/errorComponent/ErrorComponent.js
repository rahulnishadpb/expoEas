import React, {useMemo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

import createStyles from './styles';

const ErrorComponent = ({errorMessage, onRetry}) => {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.container}>
      <Text style={styles.errorText}>
        {errorMessage || 'Something went wrong. Please try again.'}
      </Text>
      <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
        <Text style={styles.retryText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ErrorComponent;
