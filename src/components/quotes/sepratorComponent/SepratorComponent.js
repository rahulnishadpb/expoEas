import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SepratorComponent = memo(({ title }) => {
  return (
    <View style={styles.separatorSection}>
      <Text style={styles.separatorText}>{title}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  separatorSection: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginVertical: 8,
  },
  separatorText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});

export default SepratorComponent;