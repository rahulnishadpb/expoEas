import React, { useEffect, useState } from 'react';
import { View, Text, Switch } from 'react-native';
import getColors from '../../../../utilities/Color';
import styles from './CompanyCarFilterStyle';

function CompanyCarFilter({ isCompanyOwnedVehicle, updateEnquiryObj }) {
  const [isSelected, setIsSelected] = useState(null);
  const Colors = getColors();

  useEffect(() => {
    setIsSelected(isCompanyOwnedVehicle?.id);
  }, [isCompanyOwnedVehicle?.id]);

  const handleToggle = (value) => {
    const newValue = value ? isCompanyOwnedVehicle?.id : null;
    updateEnquiryObj({
      isCompanyOwnedVehicle: newValue,
    });
    setIsSelected(newValue);
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterAccordion}>
        <Text style={styles.filterName}>
          Company Car
        </Text>
        <View style={styles.switchContainer}>
          <Switch
            value={!!isSelected}
            onValueChange={handleToggle}
            trackColor={{ false: Colors.LIGHT_GRAY || '#E0E0E0', true: Colors.BLUE10 || '#007AFF' }}
            thumbColor={Colors.WHITE || '#FFFFFF'}
            ios_backgroundColor={Colors.LIGHT_GRAY || '#E0E0E0'}
          />
        </View>
      </View>
    </View>
  );
}

export default CompanyCarFilter;
