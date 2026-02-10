import React, { memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Strings from '../../../../../utilities/Strings';

const AddButton = memo(({ action, onPress, styles }) => (
  <TouchableOpacity
    style={styles.addButton}
    onPress={() => onPress(action)}
    activeOpacity={0.7}>
    <Text style={styles.addIcon}>+</Text>
    <Text style={styles.addText}>
      {action === 'mobile' ? Strings.ADD_ANOTHER_NUMBER : Strings.ADD_EMAIL}
    </Text>
  </TouchableOpacity>
));

AddButton.displayName = 'AddButton';

export default AddButton;

