import React, { memo } from 'react';
import { View } from 'react-native';

const Separator = memo(({ styles }) => <View style={styles.separator} />);

Separator.displayName = 'Separator';

export default Separator;

