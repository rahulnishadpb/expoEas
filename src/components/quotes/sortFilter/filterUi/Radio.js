import React, { useEffect, useState } from 'react';
import { useSelector, shallowEqual } from 'react-redux';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './RadioStyle';

function Radio(props) {
  // Select state using useSelector with shallowEqual to prevent unnecessary rerenders
  const { enquiryId, enquiries, countryProductId } = useSelector(state => ({
    enquiryId: state.quotesReducer.enquiries?.[0]?.enquiryId,
    enquiries: state.quotesReducer.enquiries,
    countryProductId: state.quotesReducer.countryProductId,
  }), shallowEqual);

  const { filter, value, enqFilters, onChange, enqSorts, viewedOn } = props;
  const [isChecked, setIsChecked] = useState();

  useEffect(() => {
    let prefillValObj;
    if (filter.operationTypeId === 2 && !!enqSorts?.length) {
      prefillValObj = [enqSorts[0].filterSortMasterId.toString()];
    } else {
      !!enqFilters?.length > 0 && enqFilters.map(( v, i ) => {
        if (v.filterSortMasterId === filter.filterSortMasterId) {
          return prefillValObj = v?.values;
        }
      });
    }
    setIsChecked(prefillValObj);
  }, [enqFilters, enqSorts, filter, enqSorts]);

  return (
    <View style={styles.container}>
      {/* {viewedOn !== 'mWeb' && (
        <Text style={styles.headerStrong}>{filter.displayName}</Text>
      )} */}
      <View style={styles.filterWrapper}>
        <View style={styles.radioList}>
          {!!value?.length && value.map((data, i) => {
            const isSelected = data.id == isChecked?.[0];
            return (
              <View key={data.id} style={styles.radioItem}>
                <TouchableOpacity
                  style={[styles.radioFilter, isSelected && styles.activeBlock]}
                  onPress={() => onChange(data)}
                  activeOpacity={0.7}
                >
                  <View style={styles.radioLabel}>
                    <View style={[styles.radioFill, isSelected && styles.radioFillActive]} />
                    <Text style={[styles.radioText, isSelected && styles.radioTextActive]}>
                      {data.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

export default Radio;
