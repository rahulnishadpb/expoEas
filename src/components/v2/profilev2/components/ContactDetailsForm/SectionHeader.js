import React, { memo } from 'react';
import { View, Text } from 'react-native';

const SectionHeader = memo(({ title, styles }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
  </View>
));

SectionHeader.displayName = 'SectionHeader';

export default SectionHeader;

