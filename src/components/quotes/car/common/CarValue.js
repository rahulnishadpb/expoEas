import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { getIdv } from '../../../../utilities/QuoteUtils';
import createStyles from './CarValueStyle.js';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage.js';

const CarValue = (props) => {
  const result = getIdv(props.enquiry, props.filtersData);
  const styles = createStyles();

  return (
    <View style={styles.filterCarValue}>
      <Text style={styles.carValueLabel}>{'Car Value'}</Text>
      {result?.uiValue ? (
        <View style={styles.valueButton}>
          <Text style={styles.valueButtonText}>{result?.uiValue}</Text>
          <TouchableOpacity
            onPress={() => props.togglerCarValue(5)}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <CustomImage
              source={require('../../../../assets/v2/quotes-editpen-icon-mobile-app.png')}
              style={styles.editIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
};

export default CarValue;
